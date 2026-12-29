import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { z } from 'zod';
// Each operation validates the arguments before the client encodes path and query parameters.
import type { Call } from './endpoints/operation';
import { failure, limit, read, send } from './transport';

function segment(v: string) {
	if (!v || v === '.' || v === '..' || /[\/\\\u0000-\u001f\u007f]/.test(v))
		throw new Error('Invalid Transistor path segment');
	return encodeURIComponent(v);
}
export async function request(key: string, c: Call) {
	if (!key || /[^!-~]/.test(key))
		throw new Error('Invalid Transistor credential');
	const args = { ...c.args };
	const route = c.path.replace(/:(\w+)/g, (_, field: string) => {
		const v = String(args[field]);
		Reflect.deleteProperty(args, field);
		return segment(v);
	});
	const url = new URL('https://api.transistor.fm/v1' + route);
	const headers = new Headers({ accept: 'application/json' });
	let body: RequestInit['body'];
	headers.set('x-api-key', key);

	const form = new URLSearchParams();
	let upload;
	if (c.mode === 'upload') {
		upload = await resolveFileInput(args.file as FileInput, {
			maxBytes: limit,
		});
		url.searchParams.set('filename', upload.filename);
	} else {
		for (const [field, value] of Object.entries(args)) {
			if (value === undefined) continue;
			if (c.method === 'GET')
				url.searchParams.set(
					['page', 'per'].includes(field) ? 'pagination[' + field + ']' : field,
					String(value),
				);
			else if (Array.isArray(value)) {
				for (const item of value) form.append(field + '[]', String(item));
			} else
				form.set(c.mode ? c.mode + '[' + field + ']' : field, String(value));
		}
		if (form.size) {
			headers.set('content-type', 'application/x-www-form-urlencoded');
			body = form;
		}
	}

	const r = await send(c, url, headers, body);

	const text = await read(c, r);
	if (typeof text !== 'string') throw failure(c, r);
	if (!text && c.mode === 'empty') return null;
	// Validate the route-specific JSON only after handling upload URLs and private links.
	let result: unknown;
	try {
		result = JSON.parse(text);
	} catch {
		throw failure(c, r);
	}

	if (upload) {
		const parsed = z
			.object({
				data: z.object({
					attributes: z.object({
						upload_url: z.url(),
						content_type: z.string().regex(/^[ -~]+$/),
					}),
				}),
			})
			.safeParse(result);
		if (!parsed.success) throw failure(c, r);
		const attrs = parsed.data.data.attributes;
		const target = new URL(attrs.upload_url);
		if (target.protocol !== 'https:' || target.username || target.password)
			throw failure(c, r);
		await send(
			{ ...c, method: 'PUT' },
			target,
			new Headers({ 'Content-Type': attrs.content_type }),
			upload.file,
		);
	}
	// JSON:API data can be one resource or a collection. Included resources may use other schemas.
	const payload = result as { data?: unknown; included?: unknown[] };
	for (const record of [payload?.data, payload?.included].flat()) {
		if (!record || typeof record !== 'object') continue;
		const { type, attributes } = record as {
			type?: string;
			// Each resource type defines different attributes. Narrow the fields used below.
			attributes?: Record<string, unknown>;
		};
		if (!attributes) continue;
		if (type === 'subscriber') {
			Reflect.deleteProperty(attributes, 'subscribe_url');
			Reflect.deleteProperty(attributes, 'feed_url');
		}
		if (upload) Reflect.deleteProperty(attributes, 'upload_url');
		if (type === 'webhook' && typeof attributes.url === 'string') {
			try {
				const target = new URL(attributes.url);
				if (target.password) {
					target.password = '***';
					attributes.url = target.href;
				}
			} catch {
				Reflect.deleteProperty(attributes, 'url');
			}
		}
	}
	return result;
}
