// pCloud returns metadata specific to the media type and account.
import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import type { Call } from './endpoints/operation';
import { failure, limit, read, send } from './transport';

export function apiHost(value: string) {
	const candidate = value.trim();
	if (candidate === '1' || /^us$/i.test(candidate)) return 'api.pcloud.com';
	if (candidate === '2' || /^eu$/i.test(candidate)) return 'eapi.pcloud.com';
	try {
		const u = new URL(
			candidate.includes('://') ? candidate : 'https://' + candidate,
		);
		if (
			u.protocol === 'https:' &&
			!u.port &&
			!u.username &&
			!u.password &&
			!candidate.includes('\\') &&
			['api.pcloud.com', 'eapi.pcloud.com'].includes(u.hostname)
		)
			return u.hostname;
	} catch {}
	throw new Error('Select the pCloud API hostname from the OAuth redirect');
}

const link = z.object({
	hosts: z.array(z.string()).min(1),
	path: z.string().min(1),
});
function cloudFailure(c: Call, r: Response, code: number) {
	return failure(
		c,
		r,
		[1000, 2000, 2093, 2094].includes(code)
			? 401
			: code === 4000
				? 429
				: code >= 5000 && code < 6000
					? 502
					: 400,
		String(code),
	);
}
// This boundary also sees missing or malformed lists, before the operation's schema runs.
function cleanLinks(records: unknown) {
	if (!Array.isArray(records)) return;
	for (const record of records) {
		if (!record || typeof record !== 'object') continue;
		for (const key of ['linkpassword', 'password'])
			Reflect.deleteProperty(record, key);
	}
}
export async function request(key: string, c: Call) {
	const { host, token } = JSON.parse(key) as { host: string; token: string };
	if (!token || /[^!-~]/.test(token)) throw new Error('Invalid pCloud token');
	const file = c.mode.includes('binary');
	const progress =
		c.id === 'archives.extractionProgress' || c.id === 'files.progress';
	const targetHost =
		progress && typeof c.args.hostname === 'string'
			? c.args.hostname
			: apiHost(host);
	if (!/^e?api\d*\.pcloud\.com$/.test(targetHost))
		throw new Error('Invalid pCloud progress host');
	const url = new URL('https://' + targetHost + c.path);
	const headers = new Headers({ accept: file ? '*/*' : 'application/json' });
	if (!c.mode.includes('public'))
		headers.set('Authorization', 'Bearer ' + token);
	const args = { ...c.args };
	if (progress) Reflect.deleteProperty(args, 'hostname');
	if (typeof args.target === 'string')
		args.target = encodeURIComponent(args.target);
	const files = args.files as FileInput[] | undefined;
	Reflect.deleteProperty(args, 'files');
	if (c.id === 'files.upload') {
		args.renameifexists = 1;
		args.nopartial = 1;
	}
	if (c.id === 'files.replace') args.nopartial = 1;
	if (
		[
			'files.copy',
			'folders.copy',
			'publicLinks.copy',
			'thumbnails.save',
			'publicLinks.saveThumbnail',
		].includes(c.id)
	)
		args.noover = 1;
	const params = new URLSearchParams();
	for (const [name, value] of Object.entries(args)) {
		if (value === undefined || value === false) continue;
		params.set(
			name,
			value === true
				? '1'
				: Array.isArray(value)
					? value.join(',')
					: String(value),
		);
	}
	let body: RequestInit['body'];
	if (files) {
		const form = new FormData();
		for (const [k, v] of params) form.append(k, v);
		let remaining = limit;
		for (const input of files) {
			const f = await resolveFileInput(input, { maxBytes: remaining });
			remaining -= f.bytes.length;
			form.append('file', f.file);
		}
		body = form;
	} else if (c.method === 'GET') url.search = params.toString();
	else {
		headers.set('content-type', 'application/x-www-form-urlencoded');
		body = params;
	}
	const r = await send(c, url, headers, body);
	const code = Number(r.headers.get('x-error'));
	if (code) throw cloudFailure(c, r, code);
	if (file)
		return read(
			c,
			r,
			c.path.includes('zip')
				? 'archive.zip'
				: c.path.includes('text')
					? 'document.txt'
					: 'thumbnail',
		);
	const text = await read(c, r);
	let value;
	try {
		// Preserve 64-bit hashes rather than rounding them in JavaScript.
		value = JSON.parse(
			String(text),
			// A JSON reviver visits every primitive, object and array, not just numeric hashes.
			(_key: string, item: unknown, source?: { source: string }) =>
				typeof item === 'number' &&
				Number.isInteger(item) &&
				!Number.isSafeInteger(item) &&
				source?.source
					? source.source
					: item,
		);
	} catch {
		throw failure(c, r);
	}
	if (!value || !Number.isInteger(value.result)) throw failure(c, r);
	if (value.result !== 0) throw cloudFailure(c, r, value.result);
	if (c.mode.includes('download')) {
		const parsed = link.safeParse(value);
		if (!parsed.success) throw failure(c, r);
		const { hosts, path } = parsed.data;
		const server = hosts[0]!;
		if (
			!/^[a-z0-9-]+\.pcloud\.com$/i.test(server) ||
			!path.startsWith('/') ||
			path.startsWith('//') ||
			path.includes('\\')
		)
			throw new Error('Invalid pCloud content host');
		const target = new URL('https://' + server + path);
		const response = await send(c, target, new Headers({ accept: '*/*' }));
		return read(c, response, decodeName(target));
	}
	if (c.path === '/userinfo')
		for (const k of ['auth', 'access_token', 'password'])
			Reflect.deleteProperty(value, k);
	if (c.path === '/listpublinks' || c.path === '/listplshort')
		cleanLinks(value.publinks);
	if (c.path === '/listuploadlinks') cleanLinks(value.uploadlinks);
	if (c.path === '/changepublink' || c.path === '/changeuploadlink')
		cleanLinks([value]);
	return value;
}
function decodeName(url: URL) {
	const name = url.pathname.split('/').at(-1) || 'file';
	try {
		return decodeURIComponent(name);
	} catch {
		return name;
	}
}
