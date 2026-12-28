import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import type { z } from 'zod';
import type { Call, OperationId } from './client';
import { exchange, json, refusal, unclear } from './client';
import { scispaceEndpointOutputSchemas as outputs } from './endpoints/types';

const MB = 1024 * 1024;
type Upload = { path: string; file: FileInput };

/**
 * Reads something before a change. When that fails nothing has been sent, and the error has to say so with a status
 * from 400 to 499: after any other one, an approval for the change counts as used.
 */
async function look<T>(
	id: OperationId,
	call: Omit<Call, 'method'>,
	schema: z.ZodType<T>,
) {
	const raw = await json({ ...call, method: 'GET' }).catch((error) => {
		if (error?.status < 500) throw error;
	});
	const seen = schema.safeParse(raw);
	if (!seen.success)
		throw refusal(
			id,
			424,
			'SciSpace could not be asked what is there now, so nothing was changed. Try again.',
		);
	return seen.data;
}

/** Your own file at a path. SciSpace finds files by ID or by folder only, so this looks through the folder. */
async function fileAt(id: OperationId, key: string, path: string) {
	const folder = path.slice(0, path.lastIndexOf('/')) || '/';
	for (let page = 1; ; page++) {
		const { data, total } = await look(
			id,
			{
				id: 'files.list',
				key,
				path: '/files',
				query: { path: folder, recursive: false, page, page_size: 100 },
			},
			outputs['files.list'],
		).catch((error) => {
			// There is no such folder, so there is no file in it.
			if (error?.body?.code === 'resource_not_found')
				return { data: [], total: 0 };
			throw error;
		});
		const found = data.find((file) => file.path === path);
		if (found) return found;
		if (!data.length || page * 100 >= total) return undefined;
	}
}

/**
 * Saves a file at a path. SciSpace replaces what is there without asking and keeps no older version, so this looks
 * first: `files.upload` wants the path free, `files.replace` wants a file there.
 */
export async function save(
	id: 'files.upload' | 'files.replace',
	key: string,
	args: Upload,
) {
	const path = args.path.normalize('NFC');
	const { file } = await resolveFileInput(args.file, {
		maxBytes: 100 * MB,
		httpsOnly: true,
		fallbackName: path.slice(path.lastIndexOf('/') + 1),
	}).catch((error: Error) => {
		throw refusal(
			id,
			400,
			`the file could not be read, so nothing was sent. ${error.message}`,
		);
	});
	const there = await fileAt(id, key, path);
	if (there && id === 'files.upload')
		throw refusal(
			id,
			409,
			'a file is at this path already, so nothing was sent. Choose another path, or use files.replace to lose its content.',
		);
	if (!there && id === 'files.replace')
		throw refusal(
			id,
			404,
			'there is no file at this path, so nothing was sent. files.upload makes a new one.',
		);
	const form = new FormData();
	// SciSpace reads the parts in order and wants the path first.
	form.append('path', path);
	form.append('file', file);
	const { status, data } = await exchange({
		id,
		key,
		method: 'POST',
		path: '/files',
		body: form,
		timeout: 170_000,
	});
	const saved = outputs['files.get'].safeParse(data);
	if (!saved.success)
		throw unclear(
			id,
			502,
			'SciSpace took the file, but not with its usual answer.',
		);
	// 201 is a new file, 200 one that had other content before.
	return { ...saved.data, replaced: status === 200 };
}

/** Deletes a file when it is still the one at this path. */
export async function remove(
	key: string,
	{ file_id, path }: { file_id: string; path: string },
) {
	const id = 'files.delete';
	const seen = await look(
		id,
		{ id: 'files.get', key, path: `/files/${file_id}` },
		outputs['files.get'],
	);
	if (seen.path !== path.normalize('NFC'))
		throw refusal(
			id,
			409,
			'that file has another path now, so nothing was deleted. Look with files.get.',
		);
	return json({ id, key, method: 'DELETE', path: `/files/${file_id}` });
}

/** The name in a download, which SciSpace gives in plain letters and once more in full. */
export function nameOf(response: Response) {
	const header = response.headers.get('Content-Disposition') ?? '';
	const full = /filename\*=UTF-8''([^;]+)/i.exec(header)?.[1];
	const plain = /filename="([^"]+)"/i.exec(header)?.[1];
	try {
		return full ? decodeURIComponent(full) : plain;
	} catch {
		return plain;
	}
}
