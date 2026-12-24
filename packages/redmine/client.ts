// Redmine accepts user-defined custom fields and multiple resource envelopes.
import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import type { Call } from './endpoints/operation';
import { failure, limit, read, send } from './transport';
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
		// A trailing slash explicitly selects an installation root even when it resembles a UI route.
		const path = u.pathname;
		let end = path.length;
		while (end > 0 && path[end - 1] === '/') end--;
		if (end < path.length) return u.origin + path.slice(0, end);
		return (
			u.origin +
			path.replace(
				/\/(?:my\/(?:account|page)|projects\/[^/]+\/(?:issues|activity|wiki|news|settings)(?:\/.*)?|issues\/\d+|oauth\/applications)$/,
				'',
			)
		);
	} catch {
		throw new Error('Invalid Redmine server URL');
	}
}
export async function request(key: string, c: Call) {
	const { server, token, oauth } = JSON.parse(key) as {
		server: string;
		token: string;
		oauth: boolean;
	};
	const args = { ...c.args };
	const route = c.path.replace(/:(\w+)/g, (_, field: string) => {
		const v = String(args[field]);
		Reflect.deleteProperty(args, field);
		if (!v || v === '.' || v === '..' || /[\/\\\u0000-\u001f\u007f]/.test(v))
			throw new Error('Invalid Redmine ' + field);
		return encodeURIComponent(v);
	});
	const url = new URL(server + route);
	const file = c.mode === 'download';
	const headers = new Headers({ accept: file ? '*/*' : 'application/json' });
	if (!token || /[^!-~]/.test(token))
		throw new Error('Invalid Redmine credential');
	headers.set(
		oauth ? 'Authorization' : 'X-Redmine-API-Key',
		oauth ? 'Bearer ' + token : token,
	);
	let body: RequestInit['body'];
	if (c.mode === 'upload') {
		const f = await resolveFileInput(args.file as FileInput, {
			maxBytes: limit,
		});
		headers.set('Content-Type', 'application/octet-stream');
		url.searchParams.set('filename', f.filename);
		body = f.file;
	} else if (c.method === 'GET' || c.method === 'DELETE') {
		for (const [k, v] of Object.entries(args)) {
			if (k === 'custom' && v && typeof v === 'object') {
				for (const [id, value] of Object.entries(v))
					url.searchParams.set('cf_' + id, String(value));
			} else if (v !== undefined) url.searchParams.set(k, String(v));
		}
	} else if (Object.keys(args).length) {
		headers.set('Content-Type', 'application/json');
		body = JSON.stringify(args);
	}
	const r = await send(c, url, headers, body);
	const text = await read(c, r, file ? attachmentName(r) : undefined);
	if (typeof text !== 'string') return text;
	if (!text && c.mode === 'empty') return null;
	try {
		const result = JSON.parse(text);
		if (result?.user && typeof result.user === 'object')
			Reflect.deleteProperty(result.user, 'api_key');
		return result;
	} catch {
		throw failure(c, r);
	}
}

function attachmentName(r: Response) {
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
	return leaf && leaf !== '.' && leaf !== '..' && !/[\x00-\x1f\x7f]/.test(leaf)
		? leaf
		: 'attachment';
}
