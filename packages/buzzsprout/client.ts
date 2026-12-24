// Different multipart operations take different named files.
import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import type { Call } from './endpoints/operation';
import { failure, limit, read, send } from './transport';

const start = z.object({
	upload: z.object({
		id: z.union([z.string().min(1), z.int()]),
		upload_url: z.url(),
	}),
});
function segment(v: string) {
	if (!v || v === '.' || v === '..' || /[\/\\\u0000-\u001f\u007f]/.test(v))
		throw new Error('Invalid Buzzsprout path segment');
	return encodeURIComponent(v);
}
export async function request(credential: string, c: Call) {
	const oauth = !credential.startsWith('Token token=');
	const key = oauth ? credential : credential.slice(12);
	if (!key || /[^!-~]/.test(key)) throw new Error('Invalid Buzzsprout token');

	if (oauth && c.id.startsWith('team.'))
		throw new Error('Buzzsprout team operations require an API token');
	const args = { ...c.args };
	const route = c.path.replace(/:(\w+)/g, (_, field: string) => {
		const v = String(args[field]);
		Reflect.deleteProperty(args, field);
		if (
			field === 'upload_id' &&
			v &&
			v !== '.' &&
			v !== '..' &&
			!/[\x00-\x1f\x7f]/.test(v)
		)
			return encodeURIComponent(v);
		return segment(v);
	});
	const url = new URL('https://www.buzzsprout.com/api' + route);
	const headers = new Headers({
		accept: 'application/json',
		authorization: (oauth ? 'Bearer ' : 'Token token=') + key,
		'user-agent': 'Corsair/1.0',
	});
	if (c.id === 'chapters.replace' && Array.isArray(args.chapters)) {
		args.chapters = args.chapters.map(({ id: _oldId, ...entry }) => entry);
	}
	let body: RequestInit['body'];
	if (c.mode === 'draft') args.private = true;
	if (c.method === 'GET') {
		for (const [k, v] of Object.entries(args))
			if (v !== undefined) url.searchParams.set(k, String(v));
	} else if (c.mode === 'upload') {
		const f = await resolveFileInput(args.file as FileInput, {
			maxBytes: limit,
		});
		headers.set('Content-Type', 'application/json');
		const init = await send(
			c,
			url,
			new Headers(headers),
			JSON.stringify({
				filename: f.filename,
				byte_size: f.bytes.length,
				type: f.contentType,
			}),
		);
		const text = await read(c, init);
		let upload;
		try {
			upload = start.parse(JSON.parse(String(text))).upload;
		} catch {
			throw failure(c, init);
		}
		const uploadId = String(upload.id);
		if (
			!uploadId ||
			uploadId === '.' ||
			uploadId === '..' ||
			/[\x00-\x1f\x7f]/.test(uploadId)
		)
			throw failure(c, init);
		try {
			const dest = new URL(upload.upload_url);
			if (dest.protocol !== 'https:' || dest.username || dest.password)
				throw failure(c, init);
			const transfer = await send(
				{ ...c, method: 'PUT' },
				dest,
				new Headers({ 'content-type': f.contentType }),
				f.file,
			);
			await transfer.body?.cancel().catch(() => {});
			headers.delete('Content-Type');
			const finish = await send(
				c,
				new URL(url.href + '/' + encodeURIComponent(uploadId) + '/complete'),
				headers,
			);
			const result = JSON.parse(String(await read(c, finish)));
			if (!result || !['number', 'string'].includes(typeof result.id))
				throw failure(c, finish);
			return result;
		} catch (error) {
			const cause =
				error instanceof ApiError
					? error
					: new Error('Buzzsprout media transfer or completion failed.');
			cause.message +=
				' Check episodes.get before retrying. For an unfinished upload use uploads.abort with upload_id ' +
				JSON.stringify(uploadId) +
				'.';
			throw Object.assign(cause, { uploadId: upload.id });
		}
	} else if (Object.keys(args).length) {
		const files = c.id.startsWith('soundbites.')
			? []
			: [
					'artwork_file',
					'video_thumbnail_file',
					'headshot_file',
					'transcript_file',
					'artwork',
				];
		if (files.some((k) => args[k] != null)) {
			const form = new FormData();
			for (const [k, v] of Object.entries(args)) {
				if (files.includes(k) && v != null)
					form.set(
						k,
						(await resolveFileInput(v as FileInput, { maxBytes: limit })).file,
					);
				else if (v !== undefined) form.set(k, String(v ?? ''));
			}
			body = form;
		} else {
			headers.set('Content-Type', 'application/json');
			body = JSON.stringify(c.mode === 'segments' ? args.segments : args);
		}
	}
	const r = await send(c, url, headers, body);
	const text = await read(c, r);
	if (!text && c.mode === 'empty') return null;
	try {
		return JSON.parse(String(text));
	} catch {
		throw failure(c, r);
	}
}
