import { ApiError, FileInputSchema, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import { routes } from './endpoints/routes';

type Id = keyof typeof routes;
const caution = ' Check the outcome before retrying.';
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
		'Drupal ' +
			id +
			' (' +
			response.status +
			')' +
			(code ? ' ' + code : '') +
			(change && response.status >= 500 ? caution : ''),
		{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
	);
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
				throw new RangeError('Drupal response exceeds 100 MiB');
			}
			chunks.push(chunk.value);
		}
	} finally {
		reader.releaseLock();
	}
	return Buffer.concat(chunks);
}
const bundles: Record<string, string> = {
	nodes: 'node',
	terms: 'taxonomy_term',
	media: 'media',
	comments: 'comment',
	users: 'user',
	files: 'file',
};
function appendFilter(
	params: URLSearchParams,
	name: string,
	// Filters can contain arbitrarily nested conditions and lists.
	value: unknown,
	depth = 0,
) {
	if (depth > 10) throw new Error('Drupal filter is too deeply nested.');
	if (value === undefined && depth === 0) return;
	if (
		value == null ||
		(typeof value === 'object' && !Object.keys(value).length)
	)
		throw new Error(
			'Empty Drupal filter. Use the IS NULL operator for null values.',
		);
	if (typeof value === 'object') {
		for (const [field, v] of Object.entries(value)) {
			if (!/^[\w.:-]+$/.test(field))
				throw new Error('Invalid Drupal filter key.');
			appendFilter(params, name + '[' + field + ']', v, depth + 1);
		}
	} else
		params.set(
			name,
			typeof value === 'boolean' ? (value ? '1' : '0') : String(value),
		);
}
// The transport spans endpoints with different schema-validated requests and replies.
function query(args: Record<string, unknown>) {
	const params = new URLSearchParams();
	for (const name of ['limit', 'offset'])
		if (args[name] != null)
			params.set('page[' + name + ']', String(args[name]));
	for (const name of ['resourceVersion', 'langCode', 'include', 'sort'])
		if (args[name] != null) params.set(name, String(args[name]));
	if (args.includeFallback != null)
		params.set('includeFallback', args.includeFallback ? '1' : '0');
	if (args.fields && typeof args.fields === 'object')
		for (const [type, names] of Object.entries(args.fields))
			params.set('fields[' + type + ']', String(names));
	appendFilter(params, 'filter', args.filter);
	return params.size ? '?' + params : '';
}
// Narrow vendor JSON before accessing optional credential fields.
function clean(data: unknown) {
	if (!data || typeof data !== 'object') return;
	const resource = Reflect.get(data, 'data');
	const included = Reflect.get(data, 'included');
	for (const row of [
		...(Array.isArray(resource) ? resource : [resource]),
		...(Array.isArray(included) ? included : []),
	]) {
		if (
			!row ||
			typeof row !== 'object' ||
			row.type !== 'user--user' ||
			!row.attributes ||
			typeof row.attributes !== 'object'
		)
			continue;
		for (const field of ['pass', 'current_pass', 'password_reset_url'])
			Reflect.deleteProperty(row.attributes, field);
	}
}
export async function send(
	key: string,
	id: Id,
	// The transport spans endpoints with different schema-validated requests and replies.
	args: Record<string, unknown>,
	// The transport spans endpoints with different schema-validated requests and replies.
): Promise<unknown> {
	const { server, authorization } = z
		.object({
			server: z.string(),
			authorization: z.string().regex(/^(?:Basic|Bearer) [!-~]+$/),
		})
		.parse(JSON.parse(key));
	const { method, mode, riskLevel } = routes[id];
	const change = riskLevel !== 'read';
	const group = id.split('.')[0]!;
	const entity = bundles[group];
	const type = String(
		args.type ?? entity + '--' + String(args.bundle ?? entity),
	);
	const parts = mode === 'site' ? [] : type.split('--');
	if (args.id && mode !== 'create') parts.push(String(args.id));
	if (mode === 'relation') parts.push('relationships');
	if (args.field) parts.push(String(args.field));
	const url =
		server +
		'/jsonapi' +
		parts.map((p) => '/' + encodeURIComponent(p)).join('') +
		query(args);
	const mime = 'application/vnd.api+json';
	const headers = new Headers({ Authorization: authorization, Accept: mime });
	let body: string | File | undefined;
	if (mode === 'upload') {
		const file = await resolveFileInput(FileInputSchema.parse(args.file), {
			maxBytes: limit,
			fallbackName: 'upload.bin',
		});
		const filename = file.filename
			.normalize('NFKD')
			.replace(/\p{M}/gu, '')
			.replace(/[^\x20-\x7e]/g, '_');
		if (
			!file.bytes.length ||
			!/^[\x20-\x7e]+$/.test(filename) ||
			/["\\/]|^\.{1,2}$/.test(filename)
		)
			throw new Error(
				'Expected a nonempty upload with a simple ASCII filename.',
			);
		headers.set('Content-Type', 'application/octet-stream');
		headers.set('Content-Disposition', 'file; filename="' + filename + '"');
		body = file.file;
	} else if (change && mode !== 'delete') {
		headers.set('Content-Type', mime);
		const publication = args.moderationState
			? { moderation_state: args.moderationState }
			: { status: mode === 'publish' };
		const attributes =
			mode === 'draft'
				? { title: args.title, body: args.body, ...publication }
				: mode === 'publish' || mode === 'unpublish'
					? publication
					: args.attributes;
		body = JSON.stringify({
			data:
				mode === 'relation'
					? args.data
					: {
							type,
							id: args.id,
							attributes,
							relationships: args.relationships,
						},
		});
	}
	const response = await fetch(url, {
		method,
		headers,
		body,
		redirect: 'manual',
		credentials: 'omit',
		signal: AbortSignal.timeout(90000),
	}).catch(() => {
		throw new Error('Drupal connection failed.' + (change ? caution : ''));
	});
	if (!response.ok) {
		const message: Record<number, string> = {
			400: 'Check field names and filters.',
			401: 'Check site credentials.',
			403: 'Check Drupal permissions and read-only mode.',
			404: 'Check the bundle and UUID.',
			409: 'Check the resource type and ID.',
			413: 'Check the site upload limit.',
			422: 'Check required fields, text formats and relationships.',
		};
		// JSON:API error detail and links can contain customer data.
		const raw = await read(response)
			.then((bytes) => JSON.parse(bytes.toString()))
			.catch(() => null);
		const code = z
			.string()
			.regex(/^(?:[A-Za-z][A-Za-z0-9_.-]{1,62}|[0-9]{3,5}|[a-f0-9-]{36})$/)
			.safeParse(raw?.errors?.[0]?.code);
		throw failure(
			method,
			id,
			response,
			[
				response.status >= 300 && response.status < 400
					? 'Use the address the site redirects to.'
					: message[response.status],
				code.success ? code.data : undefined,
			]
				.filter(Boolean)
				.join(' '),
			change,
		);
	}
	if (response.status === 204) return null;
	const bytes = await read(response).catch((e) => {
		throw new Error(
			(e instanceof RangeError
				? 'Drupal response exceeds 100 MiB.'
				: 'Incomplete Drupal response.') + (change ? caution : ''),
		);
	});
	if (!bytes.length) return undefined;
	// The endpoint validates decoded JSON with its own response schema.
	let data: unknown;
	try {
		data = JSON.parse(bytes.toString());
	} catch {
		return undefined;
	}
	clean(data);
	return data;
}
