import { createHash } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import {
	ApiError,
	FileInputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { z } from 'zod';
import { routes } from './endpoints/routes';

type Id = keyof typeof routes;
type Grant = { value: string; until: number };
const grants = new Map<string, Promise<Grant>>();
const caution = ' Check the outcome before retrying.';
const ascii = z
	.string()
	.min(1)
	.regex(/^[!-~]+$/);
function failure(
	method: (typeof routes)[Id]['method'],
	id: string,
	response: Response,
	code?: string,
	change = false,
) {
	const raw = response.headers.get('retry-after');
	const delay =
		raw === null
			? NaN
			: /^\d+$/.test(raw)
				? Number(raw) * 1000
				: Date.parse(raw) - Date.now();
	return new ApiError(
		{ method, url: id },
		{
			url: id,
			status: response.status,
			statusText: 'Request refused',
			ok: false,
			body: undefined,
		},
		'Superset ' +
			id +
			' (' +
			response.status +
			')' +
			(code ? ' ' + code : '') +
			(change && response.status >= 500 ? caution : ''),
		{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
	);
}
type Account = {
	server: string;
	key: string;
	provider: string;
	username?: string;
	presetToken?: string;
};
async function exchange(key: string): Promise<Grant> {
	const a: Account = JSON.parse(key);
	const response = await fetch(
		a.presetToken
			? 'https://api.app.preset.io/v1/auth/'
			: a.server + '/api/v1/security/login',
		{
			method: 'POST',
			redirect: 'manual',
			signal: AbortSignal.timeout(30000),
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(
				a.presetToken
					? { name: a.presetToken, secret: a.key }
					: {
							username: a.username,
							password: a.key,
							provider: a.provider,
							refresh: true,
						},
			),
		},
	).catch(() => {
		throw new Error('Superset login could not connect.');
	});
	if (!response.ok) throw failure('POST', 'login', response);
	const body = await response.json().catch(() => null);
	const grant = z.object({ access_token: ascii }).safeParse(
		a.presetToken
			? // Preset wraps the JWT in a payload which is parsed by the grant schema.
				z.object({ payload: z.unknown() }).safeParse(body).data?.payload
			: body,
	);
	if (!grant.success) throw new AuthMissingError('superset', 'access_token');
	return { value: grant.data.access_token, until: Date.now() + 10 * 60_000 };
}
async function token(key: string, stale?: string) {
	const hash = createHash('sha256').update(key).digest('hex');
	const previous = grants.get(hash);
	if (previous) {
		const grant = await previous;
		if (grant.value !== stale && grant.until > Date.now()) return grant.value;
		if (grants.get(hash) !== previous) return token(key);
		grants.delete(hash);
	}
	const pending = exchange(key);
	if (grants.size >= 500) grants.delete(grants.keys().next().value!);
	grants.set(hash, pending);
	try {
		return (await pending).value;
	} catch (e) {
		if (grants.get(hash) === pending) grants.delete(hash);
		throw e;
	}
}
const limit = 100 * 1024 * 1024;
async function read(response: Response) {
	const reader = response.body?.getReader();
	if (!reader) return Buffer.alloc(0);
	let size = 0;
	const chunks: Uint8Array[] = [];
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > limit) {
				await reader.cancel();
				throw new RangeError('Superset response exceeds 100 MiB');
			}
			chunks.push(chunk.value);
		}
	} finally {
		reader.releaseLock();
	}
	return Buffer.concat(chunks);
}
// Rison encodes recursively nested, route-specific JSON filters.
function rison(value: unknown): string {
	if (value === null) return '!n';
	if (typeof value === 'boolean') return value ? '!t' : '!f';
	if (typeof value === 'number') return String(value);
	if (Array.isArray(value)) return '!(' + value.map(rison).join(',') + ')';
	if (typeof value === 'object')
		return (
			'(' +
			Object.entries(value)
				.filter(([, v]) => v !== undefined)
				.map(([k, v]) => rison(k) + ':' + rison(v))
				.join(',') +
			')'
		);
	const s = String(value);
	return /^[a-zA-Z_][a-zA-Z_\d.~-]*$/.test(s)
		? s
		: "'" + s.replace(/[!']/g, '!$&') + "'";
}
const mime = {
	arrow: 'application/vnd.apache.arrow.stream',
	css: 'text/css',
	zip: 'application/zip',
	csv: 'text/csv',
	xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
	png: 'image/png',
	pdf: 'application/pdf',
};
// Form parts can hold files, strings or structured JSON values.
async function makeBody(headers: Headers, media: string, body: unknown) {
	if (!media) return;
	if (media === 'multipart/form-data') {
		const form = new FormData();
		for (const [k, v] of Object.entries(
			// Form parts can hold files, strings or structured JSON values.
			z
				.record(z.string(), z.unknown())
				.parse(body),
		)) {
			if (v == null) continue;
			if (['bundle', 'formData', 'file'].includes(k)) {
				for (const input of Array.isArray(v) ? v : [v]) {
					const file = await resolveFileInput(FileInputSchema.parse(input), {
						maxBytes: limit,
						fallbackName: k === 'file' ? 'data.csv' : 'bundle.zip',
					});
					if (!file.bytes.length) throw new Error('Empty Superset upload.');
					form.append(k, file.file, file.filename);
				}
			} else if (
				Array.isArray(v) &&
				['columns_read', 'column_dates', 'null_values'].includes(k)
			)
				form.append(k, v.join(','));
			else form.append(k, typeof v === 'string' ? v : JSON.stringify(v));
		}
		return form;
	}
	headers.set('Content-Type', media);
	if (media === 'application/x-www-form-urlencoded') {
		const form = new URLSearchParams();
		for (const [k, v] of Object.entries(
			// Form parts can hold files, strings or structured JSON values.
			z
				.record(z.string(), z.unknown())
				.parse(body),
		))
			if (v != null) form.set(k, String(v));
		return form.toString();
	}
	return JSON.stringify(body);
}
async function csrf(server: string, headers: Headers) {
	const res = await fetch(server + '/api/v1/security/csrf_token/', {
		redirect: 'manual',
		headers: {
			Accept: 'application/json',
			Authorization: headers.get('Authorization')!,
		},
		signal: AbortSignal.timeout(30000),
	}).catch(() => {
		throw new Error('Superset CSRF request could not connect.');
	});
	if (!res.ok) return res;
	if (res.headers.get('content-type')?.includes('text/html'))
		throw new Error(
			'Superset returned an HTML page instead of the API. Check the server URL and login method.',
		);
	const parsed = z
		.object({ result: ascii })
		.safeParse(await res.json().catch(() => null));
	if (!parsed.success) throw new Error('Missing Superset CSRF token.');
	headers.set('X-CSRFToken', parsed.data.result);
	headers.set('Referer', server + '/');
	const cookies = res.headers
		.getSetCookie()
		.map((s) => s.split(';')[0])
		.join('; ');
	if (cookies) headers.set('Cookie', cookies);
}
const dbFields = [
	'password',
	'sqlalchemy_uri',
	'masked_encrypted_extra',
	'encrypted_extra',
	'ssh_tunnel',
	'parameters',
	'server_cert',
	'access_token',
];
// Narrow vendor JSON before accessing optional credential fields.
function sanitize(id: Id, data: unknown) {
	if (!data || typeof data !== 'object') return;
	const fields = id.startsWith('databases.')
		? dbFields
		: /^(users|profile|groups|subjects)\./.test(id)
			? ['password', 'current_password', 'access_token', 'refresh_token']
			: id.startsWith('semanticLayers.')
				? ['credentials', 'connection_config', 'configuration']
				: [];
	const result = Reflect.get(data, 'result');
	for (const row of [data, ...(Array.isArray(result) ? result : [result])]) {
		if (!row || typeof row !== 'object') continue;
		for (const name of fields) Reflect.deleteProperty(row, name);
		if (/^(datasets|sources|explore|sqlLab|dashboards)\./.test(id)) {
			const db = Reflect.get(row, 'database');
			if (db && typeof db === 'object')
				for (const name of dbFields) Reflect.deleteProperty(db, name);
		}
	}
}
export async function send(
	key: string,
	id: Id,
	// The transport spans endpoints with different schema-validated requests and replies.
	args: Record<string, unknown>,
	// The transport spans endpoints with different schema-validated requests and replies.
): Promise<unknown> {
	const a: Account = JSON.parse(key);
	const { method, path, media, file, riskLevel } = routes[id];
	const change = riskLevel !== 'read';
	let target: string = path;
	const query = new URLSearchParams();
	const format =
		file === 'data'
			? (args.format ??
				(args.body && typeof args.body === 'object'
					? Reflect.get(args.body, 'result_format')
					: undefined))
			: file === 'png' && args.download_format === 'pdf'
				? 'pdf'
				: file;
	const ext = Object.hasOwn(mime, String(format))
		? (format as keyof typeof mime)
		: undefined;
	const headers = new Headers({
		Accept: ext
			? mime[ext] +
				(id === 'styles.export' ? ', text/css' : '') +
				', application/json'
			: 'application/json',
	});
	for (const [k, v] of Object.entries(args)) {
		if (v == null || k === 'body') continue;
		if (target.includes('{' + k + '}'))
			target = target.replace('{' + k + '}', encodeURIComponent(String(v)));
		else if (k === 'If-Match') headers.set(k, String(v));
		else if (id === 'tags.objects' && Array.isArray(v))
			query.set(k, v.join(','));
		else if (k === 'q') query.set(k, typeof v === 'string' ? v : rison(v));
		else
			for (const item of Array.isArray(v) ? v : [v])
				query.append(k, String(item));
	}
	// TagRestApi.add_objects reads properties.tags despite the flat OpenAPI body.
	const body = await makeBody(
		headers,
		media,
		id === 'tags.attach' ? { properties: args.body } : args.body,
	);
	const request = async (access: string) => {
		const h = new Headers(headers);
		h.set('Authorization', 'Bearer ' + access);
		if (method !== 'GET') {
			const denied = await csrf(a.server, h);
			if (denied) return denied;
		}
		return fetch(a.server + target + (query.size ? '?' + query : ''), {
			method,
			headers: h,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(120000),
		}).catch(() => {
			throw new Error('Superset connection failed.' + (change ? caution : ''));
		});
	};
	const login = !!(a.username || a.presetToken);
	const access = login ? await token(key) : a.key;
	let response = await request(access);
	if (response.status === 401 && login)
		response = await request(await token(key, access));
	// A stale thumbnail is a documented redirect. Return only its new digest.
	if (
		response.status === 302 &&
		(id === 'dashboards.thumbnail' || id === 'charts.thumbnail')
	) {
		const location = response.headers.get('location');
		const base = a.server + target;
		if (location && URL.canParse(location, base)) {
			const next = new URL(location, base);
			const parent = base.slice(0, base.lastIndexOf('/', base.length - 2) + 1);
			if (next.href.startsWith(parent)) {
				const digest = next.href
					.slice(parent.length)
					.match(/^([a-zA-Z0-9_-]+)\/?$/)?.[1];
				if (digest) return { digest };
			}
		}
	}
	if (id === 'avatars.get' && response.status === 301) {
		const location = response.headers.get('location');
		if (!location) throw new Error('No avatar location returned.');
		const url = new URL(location, a.server + target);
		if (
			url.username ||
			url.password ||
			!['https:', 'http:'].includes(url.protocol)
		)
			throw new Error('Invalid avatar location.');
		return url.href;
	}
	if (!response.ok) {
		const err = await response.json().catch(() => null);
		const code = z
			.string()
			.regex(/^[A-Z][A-Z0-9_]{1,72}$/)
			.safeParse(
				z
					.object({ errors: z.array(z.object({ error_type: z.string() })) })
					.safeParse(err).data?.errors[0]?.error_type,
			);
		throw failure(
			method,
			id,
			response,
			code.success && code.data !== access
				? code.data
				: Object.keys(
						z.object({ message: z.record(z.string(), z.json()) }).safeParse(err)
							.data?.message ?? {},
					)
						.filter(
							(field) =>
								field !== access && /^[a-zA-Z_][\w.]{0,63}$/.test(field),
						)
						.slice(0, 8)
						.join(', '),
			change,
		);
	}
	if (response.status === 204) return null;
	const bytes = await read(response).catch((e) => {
		throw new Error(
			(e instanceof RangeError
				? 'Superset response exceeds 100 MiB.'
				: 'Incomplete Superset response.') + (change ? caution : ''),
		);
	});
	if (!bytes.length) return change ? null : undefined;
	const type =
		response.headers.get('content-type')?.split(';')[0]?.toLowerCase() ?? '';
	if (
		file &&
		response.status !== 202 &&
		!type.includes('json') &&
		!type.includes('html')
	) {
		const kind = type.includes('css')
			? 'css'
			: type.includes('arrow')
				? 'arrow'
				: type.includes('zip')
					? 'zip'
					: type.includes('csv')
						? 'csv'
						: type.includes('spreadsheet')
							? 'xlsx'
							: ext;
		if (kind)
			return toFileOutput(bytes, mime[kind], {
				filename: id + '.' + kind,
				maxBytes: limit,
				text: kind === 'csv' || kind === 'css',
			});
	}
	// The endpoint validates decoded JSON with its own response schema.
	let data: unknown;
	try {
		data = JSON.parse(bytes.toString('utf8'));
	} catch {
		return undefined;
	}
	sanitize(id, data);
	const etag = response.headers.get('etag');
	if (
		etag &&
		data &&
		typeof data === 'object' &&
		!Array.isArray(data) &&
		Object.keys(data).length &&
		!Object.hasOwn(data, 'etag') &&
		/\.(get|version|versions)$/.test(id)
	)
		Reflect.set(data, 'etag', etag);
	return data;
}
