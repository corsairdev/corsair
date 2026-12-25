import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import type { Call } from './endpoints/operation';
import {
	authorized,
	failure,
	fileResponse,
	limit,
	pageUrl,
	read,
	segment,
	send,
} from './transport';

// Only traverse Spreaker resource relations. A show, episode or page can embed the other records.
function clean(input: unknown): unknown {
	if (Array.isArray(input)) return input.map(clean);
	if (!input || typeof input !== 'object') return input;
	// Extension fields differ across records and are preserved without interpreting their contents.
	const row: Record<string, unknown> = { ...input };
	for (const k of [
		'site_limited_key',
		'site_limited_url',
		'previous_site_limited_key',
	])
		Reflect.deleteProperty(row, k);
	for (const k of [
		'show',
		'episode',
		'items',
		'statistics',
		'episodes',
		'shows',
	])
		if (Object.hasOwn(row, k)) row[k] = clean(row[k]);
	for (const k of ['next_url', 'prev_url'])
		if (typeof row[k] === 'string') {
			try {
				const next = new URL(row[k]);
				if (
					next.searchParams.has('oauth2_access_token') ||
					next.searchParams.has('access_token')
				) {
					next.searchParams.delete('oauth2_access_token');
					next.searchParams.delete('access_token');
					row[k] = next.href;
				}
			} catch {
				/* The supplied page is validated before a request. */
			}
		}
	return row;
}
// Private links open LIMITED content to anyone who has them. Spreaker sends them
// only to editors, and they are returned only on the record the call was about.
function withAccess(c: Call, payload: unknown) {
	const output = clean(payload);
	const wanted =
		c.id === 'shows.rotatePrivateKey' ||
		(c.id === 'shows.get' && c.args.export === 'show_visibility')
			? { record: 'show', fields: ['site_limited_key', 'site_limited_url'] }
			: c.id.startsWith('episodes.')
				? { record: 'episode', fields: ['site_limited_url'] }
				: undefined;
	if (!wanted || !isRecord(payload) || !isRecord(output)) return output;
	const from = payload[wanted.record];
	const to = output[wanted.record];
	if (isRecord(from) && isRecord(to))
		for (const field of wanted.fields)
			if (from[field] != null) to[field] = from[field];
	return output;
}
// Replies are untyped until the operation's schema checks them.
function isRecord(value: unknown): value is Record<string, unknown> {
	return !!value && typeof value === 'object' && !Array.isArray(value);
}
export async function request(
	key: string,
	c: Call,
	refresh?: () => Promise<string>,
) {
	const args = { ...c.args };
	const path = c.path.replace(/:(\w+)/g, (_, name: string) => {
		const value = String(args[name]);
		Reflect.deleteProperty(args, name);
		return fieldOrTag(name, value);
	});
	let url = new URL('https://api.spreaker.com' + path);
	const headers = new Headers({
		'user-agent': 'Corsair/1.0 (Server; Node.js)',
		accept:
			c.mode === 'audio'
				? 'audio/*'
				: c.mode === 'csv'
					? 'text/csv'
					: 'application/json',
	});
	let body: RequestInit['body'];
	if (c.method === 'GET') {
		if (typeof args.next_url === 'string') {
			url = pageUrl(url, args.next_url, c.path);
		} else {
			for (const [k, v] of Object.entries(args))
				if (v !== undefined) url.searchParams.set(k, String(v));
		}
		if (c.id.startsWith('search.'))
			url.searchParams.set(
				'type',
				c.id.includes('Shows') ? 'shows' : 'episodes',
			);
	} else if (c.method === 'POST' && Object.keys(args).length) {
		const form = new FormData();
		for (const [k, v] of Object.entries(args)) {
			if (v === undefined) continue;
			if (['image_file', 'media_file', 'audio_ad_file'].includes(k)) {
				// Each named file parameter is validated by FileInputSchema on its own route.
				const f = await resolveFileInput(v as FileInput, {
					maxBytes: k === 'image_file' ? 5 * 1024 * 1024 : limit,
				});
				form.append(k, f.file);
			} else if (Array.isArray(v))
				form.set(
					k,
					['tags', 'autoshares'].includes(k) ? v.join(',') : JSON.stringify(v),
				);
			else form.set(k, String(v));
		}
		body = form;
	} else if (c.method !== 'GET') {
		headers.set('content-type', 'application/x-www-form-urlencoded');
		const form = new URLSearchParams();
		for (const [k, v] of Object.entries(args))
			if (v !== undefined) form.set(k, String(v));
		if (form.size) body = form;
	}
	const response =
		c.id === 'widgets.embed'
			? await send(c, url, headers)
			: await authorized(c, url, headers, body, key, refresh);
	if (c.mode === 'audio') return fileResponse(c, response, 'episode.mp3');
	if (c.mode === 'csv') return read(c, response, 'statistics.csv');
	const raw = await read(c, response);
	if (!raw && c.write) return null;
	let data;
	try {
		data = JSON.parse(String(raw));
	} catch {
		throw failure(c, response);
	}
	if (c.id === 'widgets.embed') return data;
	const payload = data?.response;
	if (payload?.error && typeof payload.error === 'object') {
		const code = Number(payload.error.code);
		throw failure(
			c,
			response,
			code >= 400 && code <= 599 ? code : 400,
			String(payload.error.code ?? ''),
		);
	}
	if (
		c.mode === 'receipt' &&
		(payload === null || payload === undefined) &&
		data &&
		typeof data === 'object' &&
		!Object.keys(data).length
	)
		return null;
	if (
		c.write &&
		(payload === null || (Array.isArray(payload) && payload.length === 0))
	)
		return null;
	return withAccess(c, payload);
}
function fieldOrTag(name: string, value: string) {
	const encoded = segment(value);
	return name === 'tag_name' ? encoded.replaceAll('%20', '+') : encoded;
}
