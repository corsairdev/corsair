import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

// The site root, from the home page or any admin page. A post's address can't be told from a folder.
function siteRoot(value: string) {
	const invalid = new Error(
		'Use the address of your WordPress site, starting with https.',
	);
	if (/[\\\x00-\x20]/.test(value)) throw invalid;
	let u: URL;
	try {
		u = new URL(
			/^[a-z][a-z0-9+.-]*:\/\//i.test(value) ? value : 'https://' + value,
		);
	} catch {
		throw invalid;
	}
	const local = ['localhost', '127.0.0.1', '[::1]'].includes(u.hostname);
	if (
		!u.hostname ||
		u.username ||
		u.password ||
		(u.protocol !== 'https:' && !(u.protocol === 'http:' && local))
	)
		throw invalid;
	return (
		u.origin +
		u.pathname
			.replace(/\/(?:wp-admin|wp-json|wp-login\.php|index\.php)(?:\/.*)?$/, '')
			.replace(/\/+$/, '')
	);
}
const hints: Record<string, string> = {
	mp_no_records_found: 'Nothing has this ID.',
	mp_db_create_error:
		'MemberPress refused the values. Check that IDs exist and required fields are there. For a cancel or refund, the record must be active or complete.',
	mp_db_delete_error: 'MemberPress could not delete it.',
	rest_no_route:
		'Check the site address, and that the Developer Tools add-on is on.',
	rest_forbidden: 'Check the API key under MemberPress → Developer.',
};
type Id = keyof typeof routes;
// An update with an ID MemberPress doesn't have creates a new, published record, and a delete answers true.
// So every change reads the record first. ID 0 reads as the first record of the list, so the ID is compared.
async function mustExist(
	saved: string,
	read: Extract<Id, `${string}.get`>,
	id: unknown,
) {
	const found = await send(saved, read, { id });
	if (
		found &&
		typeof found === 'object' &&
		'id' in found &&
		Number(found.id) === Number(id)
	)
		return;
	throw new ApiError(
		{ method: 'GET', url: read },
		{
			status: 404,
			ok: false,
			statusText: 'resource not found',
			url: read,
			body: undefined,
		},
		'MemberPress ' +
			read +
			' resource not found 404. Nothing has this ID, and nothing was changed.',
	);
}
// Each route validates its own body before this shared transport runs.
export async function send(
	saved: string,
	id: Id,
	args: Record<string, unknown>,
) {
	const route = routes[id];
	const { method } = route;
	if ('known' in route) await mustExist(saved, route.known, args.id);
	const target = route.path.replace(/\{([\w-]+)\}/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const { key, siteUrl } = JSON.parse(saved) as {
		key: string;
		siteUrl: string;
	};
	const base = siteRoot(siteUrl);
	const url = new URL(base + target);
	for (const k of route.query as readonly string[]) {
		const value = args[k];
		if (value == null) continue;
		const name = k;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(item));
	}
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	const body =
		args.body === undefined
			? undefined
			: JSON.stringify(
					{ ...(args.custom as object | undefined), ...(args.body as object) },
					(_, v) => (typeof v === 'boolean' ? Number(v) : v),
				);
	// The reply is unknown until the schema of this operation has read it.
	const run = async (): Promise<unknown> => {
		let accepted = false;
		const headers = new Headers({
			Accept: 'application/json',
			'MEMBERPRESS-API-KEY': key,
		});

		if (body !== undefined) headers.set('Content-Type', 'application/json');
		try {
			const res = await fetch(url, {
				method,
				headers,
				body,
				redirect: 'manual',
				signal: AbortSignal.timeout(60000),
			});
			accepted = res.ok && route.riskLevel !== 'read';
			// Following a redirect would hand the key to another address.
			if (res.status >= 300 && res.status < 400)
				throw new ApiError(
					{ method, url: id },
					{
						status: res.status,
						ok: false,
						statusText: 'redirected',
						url: id,
						body: undefined,
					},
					'MemberPress ' +
						id +
						' was redirected ' +
						res.status +
						'. Use the exact address your site opens at, with or without www.',
				);
			// Error replies and successful records have different envelopes.
			const text = await read(res).catch((error) => {
				if (res.ok) throw error;
				return '';
			});
			const data = text.trim() ? parseJson(text) : undefined;
			const info = errorInfo(data);

			if (!res.ok || info.failed) {
				const status = realStatus[String(info.code)] ?? res.status;
				const secrets = [key];
				// Error bodies vary: a code can be text, a number or missing.
				const word = (value: unknown) => {
					const text = String(value ?? '');
					return /^[A-Za-z0-9_.:[\]-]{1,96}$/.test(text) &&
						!secrets.includes(text)
						? text
						: '';
				};
				const code = word(info.code);
				const field = word(info.field);
				const detail = [code, field && 'field ' + field]
					.filter(Boolean)
					.join(', ');
				const reason =
					(
						{
							400: 'invalid request',
							401: 'authentication failed',
							402: 'payment required',
							403: 'permission denied',
							404: 'resource not found',
							409: 'conflict',
							412: 'precondition failed',
							413: 'request too large',
							422: 'invalid fields',
							429: 'rate limit reached',
						} as Record<number, string>
					)[status] ??
					(status >= 500 ? 'service unavailable' : 'request refused');
				throw new ApiError(
					{ method, url: id },
					{ status, ok: false, statusText: reason, url: id, body: undefined },
					'MemberPress ' +
						id +
						' ' +
						reason +
						' ' +
						status +
						(detail ? ' (' + detail + ')' : '') +
						(status >= 500 ||
						status === 408 ||
						(id === 'transactions.refundAndCancel' &&
							info.code === 'mp_db_create_error')
							? '.' + warning.replace(/\.$/, '')
							: '') +
						(hints[code] ? '. ' + hints[code] : ''),
					{ retryAfter: retryAfter(res) },
				);
			}
			// Blank is fine where the vendor sends nothing back. Text that can't be read leaves the outcome open.
			if (route.empty && !text.trim()) return null;
			if (data === undefined) throw new Error();

			hideHashes(data, id.startsWith('members.'));
			// WordPress keeps the totals of a list in its headers.
			if ('list' in route) {
				if (!Array.isArray(data)) throw new Error();
				const count = (name: string) => {
					const n = res.headers.get(name);
					return n === null ? undefined : Number(n);
				};
				return {
					items: data,
					total: count('X-WP-Total'),
					total_pages: count('X-WP-TotalPages'),
				};
			}
			return data;
		} catch (e) {
			if (e instanceof ApiError) throw e;
			if (accepted)
				throw new Error(
					'MemberPress accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
				);
			throw new Error(
				'MemberPress ' +
					id +
					(e instanceof Error && e.message === 'Response too large'
						? ' response too large.'
						: ' request failed or response unreadable.') +
					warning,
			);
		}
	};
	return run();
}
// The transport reads untrusted response JSON before applying operation-specific schemas.
function parseJson(text: string): unknown {
	try {
		return JSON.parse(text);
	} catch {
		return undefined;
	}
}
// WordPress sends a code and a sentence. MemberPress adds a stack trace to some, so only the code is used.
function errorInfo(data: unknown) {
	const e =
		data && typeof data === 'object' ? (data as { code?: unknown }) : undefined;
	return { failed: false, code: e?.code, field: undefined, status: 400 };
}
// MemberPress answers these with HTTP 500 although nothing broke and nothing was saved.
const realStatus: Record<string, number> = {
	mp_no_records_found: 404,
	mp_db_create_error: 422,
	mp_db_delete_error: 422,
};
// MemberPress clears the password of a member before it answers. This drops the field if a site's version
// ever sends one. Custom fields live under profile and stay as they are.
function hideHashes(value: unknown, member = false) {
	if (Array.isArray(value)) {
		for (const v of value) hideHashes(v, member);
		return;
	}
	if (!value || typeof value !== 'object') return;
	// Only the fields named here are followed. The rest of the row stays unread.
	const row = value as Record<string, unknown>;
	if (member) Reflect.deleteProperty(row, 'password');
	for (const k of ['member', 'parent', 'author']) hideHashes(row[k], true);
	for (const k of [
		'membership',
		'subscription',
		'coupon',
		'group',
		'first_txn',
		'latest_txn',
		'active_memberships',
		'authorized_memberships',
		'valid_memberships',
		'recent_transactions',
		'recent_subscriptions',
	])
		hideHashes(row[k]);
	hideHashes(row.data, member || row.evt_id_type === 'users');
}

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

async function read(response: Response) {
	if (!response.body) return '';
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > 25 * 1024 * 1024) {
				await reader.cancel();
				throw new Error('Response too large');
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts).toString('utf8');
	} finally {
		reader.releaseLock();
	}
}
