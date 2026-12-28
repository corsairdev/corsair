import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

const hints: Record<string, string> = {
	invalid_auth_token: 'Check the API token and the organization ID.',
	keyset_conflict: 'Send either page or after.',
	keyset_unsupported_sort: 'Use page, or leave out sort.',
	unsupported_filter: 'This list does not take that filter field.',
	unsupported_sort: 'This list cannot be sorted by that field.',
};
type Id = keyof typeof routes;
// Each route validates its own body before this shared transport runs.
export async function send(
	saved: string,
	id: Id,
	args: Record<string, unknown>,
) {
	const data = await sendRaw(saved, id, args);
	// A new webhook shows its signing secret once.
	hideSecrets(data, id === 'webhooks.create');
	return data;
}
// Webhook setup needs whole addresses and the signing secrets.
export async function sendRaw(
	saved: string,
	id: Id,
	args: Record<string, unknown>,
) {
	const route = routes[id];
	const { method } = route;
	const target = route.path.replace(/\{([\w-]+)\}/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const { key, organizationId } = JSON.parse(saved) as {
		key: string;
		organizationId: string;
	};
	const base = 'https://api.productive.io/api/v2';
	const url = new URL(base + target);
	if (args.nextLink) {
		// The link carries its own filter and position, and it has to be for this same list.
		let next: URL;
		try {
			next = new URL(String(args.nextLink));
		} catch {
			throw new Error('Invalid Productive ' + id + ' input at nextLink');
		}
		if (next.origin !== url.origin || next.pathname !== url.pathname)
			throw new Error('Invalid Productive ' + id + ' input at nextLink');
		url.search = next.search;
	}
	for (const k of route.query as readonly string[]) {
		const value = args[k];
		if (value == null) continue;
		const name =
			('rename' in route && (route.rename as Record<string, string>)[k]) || k;
		if (k === 'filter') {
			addFilter(url, 'filter', value);
			continue;
		}
		if (k === 'include') {
			url.searchParams.set(name, (value as string[]).join(','));
			continue;
		}
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(item));
	}
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	const fields = toDocument(id, args);
	const body = fields === undefined ? undefined : JSON.stringify(fields);
	// The reply is unknown until the schema of this operation has read it.
	const run = async (): Promise<unknown> => {
		let accepted = false;
		const authorization = key;
		const headers = new Headers({
			Accept: 'application/vnd.api+json',
			'X-Auth-Token': authorization,
		});
		headers.set('X-Organization-Id', organizationId);
		// Productive wants its content type on every change, with or without a body.
		if (method !== 'GET')
			headers.set('Content-Type', 'application/vnd.api+json');
		try {
			const res = await fetch(url, {
				method,
				headers,
				body,
				redirect: 'error',
				signal: AbortSignal.timeout(60000),
			});
			accepted = res.ok && route.riskLevel !== 'read';
			// Error replies and successful records have different envelopes.
			const text = await read(res).catch((error) => {
				if (res.ok) throw error;
				return '';
			});
			const data = text.trim() ? parseJson(text) : undefined;
			const info = errorInfo(data);

			if (!res.ok || info.failed) {
				const status = res.ok ? info.status : res.status;
				const secrets = [key, authorization, authorization.split(' ').at(-1)];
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
					'Productive ' +
						id +
						' ' +
						reason +
						' ' +
						status +
						(detail ? ' (' + detail + ')' : '') +
						(status >= 500 || status === 408
							? '.' + warning.replace(/\.$/, '')
							: '') +
						(hints[code] ? '. ' + hints[code] : ''),
					{ retryAfter: retryAfter(res) },
				);
			}
			// Blank is fine where the vendor sends nothing back. Text that can't be read leaves the outcome open.
			if (route.empty && !text.trim()) return null;
			if (data === undefined) throw new Error();
			if ('noReply' in route) {
				// Any other JSON means it worked, because the vendor documents no reply here.
				const said =
					data && typeof data === 'object'
						? (data as {
								error?: object | string | boolean;
								errors?: object;
								success?: boolean;
							})
						: {};
				if (
					said.error ||
					said.success === false ||
					(Array.isArray(said.errors) && said.errors.length)
				) {
					accepted = false;
					throw new Error();
				}
				return null;
			}

			return data;
		} catch (e) {
			if (e instanceof ApiError) throw e;
			if (accepted)
				throw new Error(
					'Productive accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
				);
			throw new Error(
				'Productive ' +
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
// JSON:API errors carry a status, often a code, and a fixed title such as "Unsupported Filter". The detail can quote the caller.
function errorInfo(data: unknown) {
	const e =
		data && typeof data === 'object'
			? (
					data as {
						errors?: {
							status?: string | number;
							code?: string;
							title?: string;
							source?: { pointer?: string; parameter?: string };
						}[];
					}
				).errors?.[0]
			: undefined;
	const title = e?.title
		?.toLowerCase()
		.replace(/[^a-z0-9]+/g, '_')
		.slice(0, 60);
	return {
		failed: Boolean(e),
		code: e?.code ?? title,
		field: e?.source?.parameter ?? e?.source?.pointer?.split('/').at(-1),
		status: Number(e?.status) || 400,
	};
}
type Link = readonly [relationship: string, type: string, many?: boolean];
// Callers send plain fields. Productive wants attributes and links apart.
function toDocument(id: Id, args: Record<string, unknown>) {
	const route = routes[id];
	if (!('data' in route)) return args.body;
	const links: Record<string, Link> = 'links' in route ? route.links : {};
	const attributes: Record<string, unknown> = {},
		relationships: Record<string, { data: object | null }> = {};
	// The value is JSON whose fields differ per operation or account, so no stricter type fits.
	const fields: Record<string, unknown> = {
		...(args.body as object | undefined),
		...('preset' in route ? route.preset : {}),
	};
	for (const [k, v] of Object.entries(fields)) {
		const link = Object.hasOwn(links, k) ? links[k] : undefined;
		if (!link) {
			attributes[k] = v;
			continue;
		}
		// The value is JSON whose fields differ per operation or account, so no stricter type fits.
		const one = (x: unknown) =>
			x == null ? null : { type: link[1], id: String(x) };
		relationships[link[0]] = {
			data: link[2] ? (v as unknown[]).map(one) : one(v),
		};
	}
	return {
		data: {
			type: route.data,
			...(args.id === undefined ? {} : { id: String(args.id) }),
			...(Object.keys(attributes).length ? { attributes } : {}),
			...(Object.keys(relationships).length ? { relationships } : {}),
		},
	};
}
export const HIDDEN = '***';
function maskAddress(value: string) {
	try {
		const url = new URL(value);
		if (url.password) url.password = HIDDEN;
		// Anyone who has a hook address such as /hooks/catch/123/abc can post to it, so the path is hidden as well.
		// Looked at as it was saved: read as an address, "/key/.." turns into "/".
		if (!/^[a-z][a-z0-9+.-]*:\/\/[^/\\?#]+\/?(?:[?#]|$)/i.test(value))
			url.pathname = '/' + HIDDEN;
		for (const name of new Set(url.searchParams.keys()))
			url.searchParams.set(name, HIDDEN);
		return url.href === new URL(value).href ? value : url.href;
	} catch {
		return value;
	}
}
// Names Productive itself gives to keys and private mail-in addresses. Custom fields sit deeper and are never touched.
const secrets = [
	'email_key',
	'ical_token',
	'invitation_token',
	'scim_bearer_token',
	'signature_token',
];
// The value is JSON whose fields differ per operation or account, so no stricter type fits.
type Entry = { type?: string; attributes?: Record<string, unknown> | null };
function hideSecrets(data: unknown, keep: boolean) {
	if (!data || typeof data !== 'object') return;
	const { data: main, included } = data as {
		data?: Entry | Entry[] | null;
		included?: Entry[] | null;
	};
	for (const entry of [main, included].flat()) {
		const a = entry?.attributes;
		if (!a || typeof a !== 'object') continue;
		for (const name of secrets)
			if (!(keep && name === 'signature_token'))
				Reflect.deleteProperty(a, name);
		if (entry?.type === 'proposals') Reflect.deleteProperty(a, 'password');
		if (entry?.type !== 'webhooks' && entry?.type !== 'webhook_logs') continue;
		if (typeof a.target_url === 'string')
			a.target_url = maskAddress(a.target_url);
		if (a.custom_headers && typeof a.custom_headers === 'object')
			a.custom_headers = Object.fromEntries(
				Object.keys(a.custom_headers).map((name) => [name, HIDDEN]),
			);
	}
}
// {due_date:{lt:x}} becomes filter[due_date][lt]=x, and a list is joined with commas.
function addFilter(url: URL, path: string, value: unknown) {
	if (value === undefined) return;
	if (value && typeof value === 'object' && !Array.isArray(value))
		for (const [k, v] of Object.entries(value))
			addFilter(url, path + '[' + k + ']', v);
	else url.searchParams.append(path, String(value));
}

function retryAfter(response: Response) {
	const header =
		response.headers.get('Retry-After') ??
		response.headers.get('X-RateLimit-Reset');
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
