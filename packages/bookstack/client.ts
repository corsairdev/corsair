// Form fields can be nested arrays of tags and permissions.
import type { FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { Call } from './endpoints/operation';
import { failure, limit, mediaType, read, send } from './transport';
export function serverRoot(value: string) {
	try {
		if (
			/[\\\u0000-\u001f]/.test(value) ||
			!/^https?:\/\/[^/?#@]+(?:[/?#]|$)/i.test(value)
		)
			throw new Error();
		const u = new URL(value);
		if (
			u.username ||
			u.password ||
			(u.protocol !== 'https:' &&
				!['localhost', '127.0.0.1', '[::1]'].includes(u.hostname))
		)
			throw new Error();
		// A trailing slash explicitly names the installation root, even under /api/docs/.
		const path = u.pathname;
		let end = path.length;
		while (end > 0 && path[end - 1] === '/') end--;
		if (end < path.length) return u.origin + path.slice(0, end);
		return (
			u.origin +
			path.replace(
				/\/(?:api\/docs|my-account\/api-tokens|settings\/users\/[^/]+\/edit|(?:books|shelves)\/[^/]+(?:\/page\/[^/]+|\/page|\/chapter\/[^/]+))$/,
				'',
			)
		);
	} catch {
		throw new Error('Invalid BookStack server URL');
	}
}
// Multipart fields can be scalars, arrays or nested objects. Recurse after narrowing each value.
function formField(form: FormData, key: string, value: unknown) {
	if (value === undefined) return;
	if (value !== null && typeof value === 'object') {
		const entries = Object.entries(value);
		if (!entries.length)
			throw new Error('Clear ' + key + ' separately from a file upload.');
		for (const [name, item] of entries)
			formField(form, key + '[' + name + ']', item);
	} else
		form.set(
			key,
			typeof value === 'boolean' ? String(Number(value)) : String(value ?? ''),
		);
}
export async function request(key: string, c: Call) {
	const { server, token } = JSON.parse(key) as {
		server: string;
		token: string;
	};
	const args = { ...c.args };
	const route = c.path.replace(/:(\w+)/g, (_, field: string) => {
		const v = String(args[field]);
		Reflect.deleteProperty(args, field);
		if (!v || v === '.' || v === '..' || /[\/\\\u0000-\u001f\u007f]/.test(v))
			throw new Error('Invalid BookStack ' + field);
		return encodeURIComponent(v);
	});
	const url = new URL(server + '/api' + route);
	const file = c.mode === 'file';
	const headers = new Headers({
		accept: file ? '*/*' : 'application/json',
		authorization: 'Token ' + token,
	});
	let body: RequestInit['body'];
	let method = c.method;
	if (c.method === 'GET') {
		for (const [k, v] of Object.entries(args)) {
			if (k === 'filter' && v && typeof v === 'object') {
				for (const [field, value] of Object.entries(v))
					url.searchParams.append(
						'filter[' + field + ']',
						typeof value === 'boolean' ? String(Number(value)) : String(value),
					);
			} else if (v !== undefined) url.searchParams.set(k, String(v));
		}
	} else if (args.image || args.file) {
		const form = new FormData();
		if (method === 'PUT') {
			form.set('_method', 'PUT');
			method = 'POST';
		}
		for (const [k, v] of Object.entries(args)) {
			if (c.method === 'POST' && Array.isArray(v) && !v.length) continue;
			if (k === 'file' || k === 'image')
				form.set(
					k,
					(await resolveFileInput(v as FileInput, { maxBytes: 50000 * 1024 }))
						.file,
				);
			else formField(form, k, v);
		}
		body = form;
	} else if (Object.keys(args).length) {
		headers.set('Content-Type', 'application/json');
		body = JSON.stringify(args);
	}
	const r = await send({ ...c, method }, url, headers, body);
	const text = await read(c, r, file ? downloadName(r, c.path) : undefined);
	if (typeof text !== 'string') return text;
	if (!text && c.mode === 'empty') return null;
	try {
		const result = JSON.parse(text);
		if (
			c.id === 'attachments.get' &&
			result.external === false &&
			typeof result.content === 'string'
		) {
			const name = String(result.name ?? 'attachment');
			const ext =
				typeof result.extension === 'string'
					? result.extension.replace(/^\./, '')
					: '';
			const filename =
				ext && !name.toLowerCase().endsWith('.' + ext.toLowerCase())
					? name + '.' + ext
					: name;
			result.content = toFileOutput(
				Buffer.from(result.content, 'base64'),
				mediaType(filename),
				{ filename, includeContent: true, maxBytes: limit },
			);
		}
		return result;
	} catch {
		throw failure(c, r);
	}
}

function downloadName(r: Response, path: string) {
	const header = r.headers.get('content-disposition') ?? '';
	const encoded = /filename\*=UTF-8''([^;]+)/i.exec(header)?.[1];
	const plain = /filename="([^"]+)"|filename=([^;]+)/i.exec(header);
	let name = plain?.[1] ?? plain?.[2];
	if (encoded) {
		try {
			name = decodeURIComponent(encoded);
		} catch {
			/* Fall back to the ASCII filename. */
		}
	}
	const leaf = name?.split(/[\\/]/).at(-1)?.trim();
	if (leaf && leaf !== '.' && leaf !== '..' && !/[\x00-\x1f\x7f]/.test(leaf))
		return leaf;
	if (!path.includes('/export/')) return 'image';
	const kind = path.split('/').at(-1);
	return (
		'export.' +
		(kind === 'markdown' ? 'md' : kind === 'plaintext' ? 'txt' : kind)
	);
}
