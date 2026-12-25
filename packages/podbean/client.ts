import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import type { Call } from './endpoints/operation';
import { failure, limit, read, send } from './transport';
export async function request(
	key: string,
	c: Call,
	refresh?: () => Promise<string>,
) {
	if (!key || /[^!-~]/.test(key)) throw new Error('Invalid Podbean token');
	const { episodeId, file, ...args } = c.args;
	if (
		episodeId !== undefined &&
		(!episodeId ||
			episodeId === '.' ||
			episodeId === '..' ||
			/[\/\\\u0000-\u001f\u007f]/.test(String(episodeId)))
	)
		throw new Error('Invalid episodeId');
	const url = new URL(
		'https://api.podbean.com/v1' +
			c.path.replace(':episodeId', encodeURIComponent(String(episodeId))),
	);
	const headers = new Headers({
		accept: 'application/json',
		'user-agent': 'Corsair/1.0',
	});
	const params = new URLSearchParams();

	if (c.mode === 'draft') params.set('status', 'draft');
	const upload = file
		? await resolveFileInput(file as FileInput, { maxBytes: limit })
		: undefined;
	if (upload) {
		params.set('filename', upload.filename);
		params.set('content_type', upload.contentType);
		params.set('filesize', String(upload.bytes.length));
	}
	for (const [field, value] of Object.entries(args)) {
		if (field === 'chapters' && Array.isArray(value)) {
			if (value.length === 0) params.set('chapters', '[]');
			value.forEach((chapter, i) => {
				params.set('chapters[' + i + '][title]', chapter.title);
				params.set(
					'chapters[' + i + '][start_time]',
					String(chapter.start_time),
				);
			});
		} else if (Array.isArray(value)) {
			for (const entry of value) params.append(field + '[]', String(entry));
		} else if (value !== undefined) params.set(field, String(value));
	}
	// File resolution happens once. Never replay a PUT to the separate storage host.
	async function authorized(token: string) {
		if (!token || /[^!-~]/.test(token))
			throw new Error('Invalid Podbean token');
		const form = new URLSearchParams(params);
		if (c.id !== 'embed.get') form.set('access_token', token);
		const endpoint = new URL(url);
		if (c.method === 'GET') endpoint.search = form.toString();
		else headers.set('content-type', 'application/x-www-form-urlencoded');
		const r = await send(
			c,
			endpoint,
			headers,
			c.method === 'GET' ? undefined : form,
		);
		const text = await read(c, r);
		let value;
		try {
			value = JSON.parse(String(text));
		} catch {
			throw failure(c, r);
		}
		if (
			typeof value?.error === 'string' &&
			typeof value.error_description === 'string'
		)
			throw failure(
				c,
				r,
				value.error === 'invalid_token' ? 401 : 400,
				value.error,
			);
		return { r, result: value };
	}
	const { r, result } = await authorized(key).catch(async (error) => {
		if (!refresh || !(error instanceof ApiError) || error.status !== 401)
			throw error;
		return authorized(await refresh());
	});
	if (upload) {
		const receipt = z
			.object({ presigned_url: z.url(), file_key: z.string().min(1) })
			.safeParse(result);
		if (!receipt.success) throw failure(c, r);
		const target = new URL(receipt.data.presigned_url);
		if (target.protocol !== 'https:' || target.username || target.password)
			throw failure(c, r);
		await send(
			{ ...c, method: 'PUT' },
			target,
			new Headers({ 'content-type': upload.contentType }),
			upload.file,
		);
		return { file_key: receipt.data.file_key };
	}
	return result;
}
