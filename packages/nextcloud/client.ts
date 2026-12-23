// DAV properties are extensible by installed apps. Keep them in the original XML.

import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import { XMLParser, XMLValidator } from 'fast-xml-parser';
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
		return (
			u.origin +
			u.pathname
				.replace(
					/\/(?:index\.php\/)?(?:apps\/(?:files|dashboard|notes|calendar|contacts)|settings\/user\/security)(?:\/.*)?$|\/remote\.php\/dav(?:\/.*)?$|\/index\.php\/?$/,
					'',
				)
				.replace(/\/+$/, '')
		);
	} catch {
		throw new Error('Invalid Nextcloud server URL');
	}
}
function segment(v: string) {
	if (!v || v === '.' || v === '..' || /[\/\\\u0000-\u001f\u007f]/.test(v))
		throw new Error('Invalid Nextcloud path segment');
	return encodeURIComponent(v);
}
const path = (v: string) => v.split('/').map(segment).join('/');
function cleanShare(item: unknown, created: boolean) {
	if (!item || typeof item !== 'object' || Array.isArray(item)) return item;
	const result = { ...item } as Record<string, unknown>;
	if (result.share_type === 3 || result.share_type === '3')
		Reflect.deleteProperty(result, 'share_with');
	for (const field of [
		'password',
		'share_password',
		'token',
		'share_token',
		'password_expiration_time',
		...(created ? [] : ['url']),
	])
		Reflect.deleteProperty(result, field);
	return result;
}
export async function request(key: string, c: Call) {
	const { server, user, authorization } = JSON.parse(key) as Record<
		'server' | 'user' | 'authorization',
		string
	>;
	const args = { ...c.args };
	const route = c.path.replace(/:(\w+)/g, (_, field: string) => {
		if (field === 'user') return segment(user);
		const v = String(args[field]);
		Reflect.deleteProperty(args, field);
		return field === 'path' ? path(v) : segment(v);
	});
	const url = new URL(server + route);
	const ocs = route.startsWith('/ocs/');
	const file = c.mode === 'file';
	const xml = ['PROPFIND', 'PROPPATCH', 'REPORT', 'SEARCH'].includes(c.method);
	const headers = new Headers({
		authorization,
		accept: file
			? '*/*'
			: xml
				? 'application/xml'
				: c.mode === 'dav'
					? '*/*'
					: 'application/json',
	});
	if (ocs) headers.set('OCS-APIRequest', 'true');
	let body: RequestInit['body'] | undefined;
	if (args.etag) {
		headers.set('If-Match', String(args.etag));
		Reflect.deleteProperty(args, 'etag');
	}
	if (
		(c.id.endsWith('.create') && c.method === 'PUT') ||
		c.id === 'files.upload'
	)
		headers.set('If-None-Match', '*');
	if (args.destination) {
		headers.set(
			'Destination',
			server +
				'/remote.php/dav/files/' +
				segment(user) +
				'/' +
				path(String(args.destination)),
		);
		headers.set('Overwrite', 'F');
	} else if (xml) {
		headers.set('Content-Type', 'application/xml; charset=utf-8');
		if (c.method === 'PROPFIND')
			headers.set('Depth', c.id === 'files.stat' ? '0' : '1');
		body =
			c.method === 'PROPPATCH'
				? `<d:propertyupdate xmlns:d="DAV:" xmlns:oc="http://owncloud.org/ns"><d:set><d:prop><oc:favorite>${args.favorite ? 1 : 0}</oc:favorite></d:prop></d:set></d:propertyupdate>`
				: '<d:propfind xmlns:d="DAV:"><d:allprop/></d:propfind>';
	} else if (args.file) {
		const f = await resolveFileInput(args.file as FileInput, {
			maxBytes: limit,
		});
		if (c.method === 'POST') {
			body = new FormData();
			body.set('file', f.file);
		} else {
			headers.set(
				'Content-Type',
				c.id.startsWith('calendar.')
					? 'text/calendar; charset=utf-8'
					: c.id.startsWith('contacts.')
						? 'text/vcard; charset=utf-8'
						: f.contentType,
			);
			body = f.file;
		}
	} else if (c.method === 'GET' || c.method === 'DELETE') {
		for (const [k, v] of Object.entries(args))
			if (v !== undefined) url.searchParams.set(k, String(v));
	} else if (Object.keys(args).length) {
		headers.set('Content-Type', 'application/json');
		body = JSON.stringify(args);
	}
	const r = await send(c, url, headers, body);
	const text = await read(
		c,
		r,
		file
			? c.id === 'notes.downloadAttachment'
				? String(args.path).split('/').at(-1) || 'attachment'
				: decodeURIComponent(url.pathname.split('/').at(-1) ?? 'file')
			: undefined,
	);
	if (typeof text !== 'string') return text;
	try {
		if (xml || r.status === 207) {
			if (/<!DOCTYPE/i.test(text) || XMLValidator.validate(text) !== true)
				throw new Error();
			const data = new XMLParser({
				removeNSPrefix: true,
				parseTagValue: false,
				processEntities: false,
			}).parse(text);
			const records = data.multistatus?.response;
			if (!records) throw new Error();
			const entries = (Array.isArray(records) ? records : [records]).map(
				(row) => ({
					href: row.href,
					status: row.status,
					properties: row.propstat ? [row.propstat].flat() : [],
				}),
			);
			if (
				c.write &&
				!entries.some(
					(row) =>
						/ 2\d\d /.test(row.status) ||
						row.properties.some((p: { status: string }) =>
							/ 2\d\d /.test(p.status),
						),
				)
			)
				throw new Error();
			return { entries, xml: text };
		}
		if (!text && (c.mode === 'dav' || c.mode === 'empty')) return null;
		const data = JSON.parse(text);
		if (ocs) {
			const { meta, data: result } = data.ocs;
			const code = Number(meta.statuscode);
			if (![100, 200].includes(code) || meta.status !== 'ok')
				throw failure(
					c,
					r,
					code >= 400 && code <= 599 ? code : 400,
					String(meta.statuscode),
				);
			if (c.mode === 'empty') return result;
			if (c.id.startsWith('shares.'))
				return Array.isArray(result)
					? result.map((v) => cleanShare(v, false))
					: cleanShare(result, c.id === 'shares.create');
			return result;
		}
		if (c.id === 'notes.list')
			return {
				notes: data,
				chunkCursor: r.headers.get('X-Notes-Chunk-Cursor'),
				lastModified: r.headers.get('Last-Modified'),
			};
		return data;
	} catch (e) {
		if (e instanceof ApiError) throw e;
		throw failure(c, r);
	}
}
