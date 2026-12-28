import { randomUUID } from 'node:crypto';
import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import type { z } from 'zod';
import type { Call, OperationId } from './client';
import {
	exchange,
	json,
	refusal,
	SciSpaceUnclearError,
	unclear,
} from './client';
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
		// 408 is a timeout, and like 500 and up it would count as a change that may have run.
		if (error?.status < 500 && error.status !== 408) throw error;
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

/** Reads the file somebody gave, from its content or its link. */
async function given(id: OperationId, { path, file }: Upload) {
	const read = await resolveFileInput(file, {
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
	return read.file;
}

/** Sends a file to a path. SciSpace replaces what is there without asking, and keeps no older version. */
async function send(id: OperationId, key: string, path: string, file: File) {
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
	return { status, saved: saved.data };
}

/**
 * Uploads a new file. SciSpace has no upload that refuses a taken path, but its move does. So the file arrives under a
 * name of its own and then moves to its place, and nobody's file is lost when two uploads meet.
 */
export async function upload(key: string, args: Upload) {
	const id = 'files.upload';
	const path = args.path.normalize('NFC');
	const file = await given(id, args);
	const waiting = `/corsair-upload-${randomUUID()}`;
	const { saved } = await send(id, key, waiting, file).catch((error) => {
		if (!(error instanceof SciSpaceUnclearError)) throw error;
		// Whatever happened, it happened at the other name. So it is safe to try again.
		throw refusal(
			id,
			424,
			`SciSpace did not confirm the file, so it is not at its path. Try again. A copy may be left at ${waiting}.`,
		);
	});
	const one = { key, path: `/files/${saved.id}` };
	try {
		return await json({
			...one,
			id,
			method: 'PATCH',
			body: { new_path: path },
		});
	} catch (error) {
		if (error instanceof SciSpaceUnclearError) {
			// The answer got lost, but the file itself says where it is.
			const now = await look(
				id,
				{ ...one, id: 'files.get' },
				outputs['files.get'],
			).catch(() => undefined);
			if (now?.path === path) return now;
			if (now?.path !== waiting)
				throw new SciSpaceUnclearError(
					id,
					`The file arrived as ${saved.id}, but may not be at its path.`,
				);
		}
		const cleared = await json({ ...one, id, method: 'DELETE' }).then(
			(reply) => outputs['files.delete'].safeParse(reply).success,
			() => false,
		);
		// A lost answer has no status and no reason to pass on: the file is still at the other name.
		const {
			status = 424,
			body,
			retryAfter,
		} = error instanceof ApiError ? error : ({} as Partial<ApiError>);
		const words =
			body?.code === 'name_conflict'
				? 'that path already belongs to a file or a folder, so nothing was changed. Choose another path, or use files.replace.'
				: `the file could not be put at its path, so nothing was changed. ${body?.message ?? 'Try again.'}`;
		throw refusal(
			id,
			status,
			cleared ? words : `${words} A copy may be left at ${waiting}.`,
			{ code: body?.code, wait: retryAfter },
		);
	}
}

/** Puts new content in a file that is there. */
export async function replace(key: string, args: Upload) {
	const id = 'files.replace';
	const path = args.path.normalize('NFC');
	const file = await given(id, args);
	if (!(await fileAt(id, key, path)))
		throw refusal(
			id,
			404,
			'there is no file at this path, so nothing was sent. files.upload makes a new one.',
		);
	const { status, saved } = await send(id, key, path, file);
	// 200 is a file that had other content before. 201 is a new one, when the old one went away in the meantime.
	return { ...saved, replaced: status === 200 };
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
