import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import {
	DROPBOX_CONTENT_BASE,
	DropboxAPIError,
	makeAuthenticatedDropboxRequest,
} from '../client';
import type { DropboxEndpoints } from '../index';
import type { DropboxEndpointOutputs } from './types';

const UPLOAD_MAX_BYTES = 25 * 1024 * 1024;

/** The arguments header takes ASCII only, so a name in another script goes as \\u escapes, which Dropbox reads. */
// unknown: each call has its own arguments, and they only go through JSON.stringify
const apiArg = (args: Record<string, unknown>) =>
	JSON.stringify(args).replace(
		/[\x7f-\uffff]/g,
		(c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`,
	);

export const copy: DropboxEndpoints['filesCopy'] = async (ctx, input) => {
	const result = await makeAuthenticatedDropboxRequest<
		DropboxEndpointOutputs['filesCopy']
	>('files/copy_v2', ctx, {
		method: 'POST',
		body: input,
	});

	if (result.metadata && ctx.db.files) {
		try {
			const meta = result.metadata;
			if (meta['.tag'] === 'file') {
				await ctx.db.files.upsertByEntityId(meta.id, {
					...meta,
					client_modified: meta.client_modified
						? new Date(meta.client_modified)
						: null,
					server_modified: meta.server_modified
						? new Date(meta.server_modified)
						: null,
				});
			}
		} catch (error) {
			console.warn('Failed to save file to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'dropbox.files.copy',
		{ from_path: input.from_path, to_path: input.to_path },
		'completed',
	);
	return result;
};

export const deleteFile: DropboxEndpoints['filesDelete'] = async (
	ctx,
	input,
) => {
	const result = await makeAuthenticatedDropboxRequest<
		DropboxEndpointOutputs['filesDelete']
	>('files/delete_v2', ctx, {
		method: 'POST',
		body: { path: input.path },
	});

	if (ctx.db.files || ctx.db.folders) {
		try {
			const meta = result.metadata;
			if (meta['.tag'] === 'file' && ctx.db.files) {
				await ctx.db.files.deleteByEntityId(meta.id);
			} else if (meta['.tag'] === 'folder' && ctx.db.folders) {
				await ctx.db.folders.deleteByEntityId(meta.id);
			}
		} catch (error) {
			console.warn('Failed to delete file from database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'dropbox.files.delete',
		{ path: input.path },
		'completed',
	);
	return result;
};

// Dropbox's temporary links work for four hours.
const TEMPORARY_LINK_MS = 4 * 60 * 60_000;
// How long the bytes behind a temporary link may take to arrive.
const LINK_DOWNLOAD_TIMEOUT_MS = 120_000;

/**
 * The file from its temporary link (files/get_temporary_link): an address
 * anyone can download it from for four hours, which the result passes on as
 * `sourceUrl`. Null when Dropbox gives no link (an unsupported file, a path
 * that isn't there) or the bytes can't be read from it; the caller then
 * downloads through files/download, which reports any error itself.
 */
async function viaTemporaryLink(
	ctx: Parameters<typeof makeAuthenticatedDropboxRequest>[1],
	path: string,
): Promise<{
	bytes: Uint8Array;
	contentType: string | null;
	sourceUrl: string;
	sourceUrlExpiresAt: string;
	name?: string;
} | null> {
	try {
		const asked = Date.now();
		const { link, metadata } = await makeAuthenticatedDropboxRequest<{
			link?: string;
			metadata?: { name?: string };
		}>('files/get_temporary_link', ctx, { method: 'POST', body: { path } });
		if (!link?.startsWith('https://')) return null;
		// No Authorization header: the link is its own credential.
		const response = await fetch(link, {
			signal: AbortSignal.timeout(LINK_DOWNLOAD_TIMEOUT_MS),
		});
		if (!response.ok) {
			// Freed before the fallback starts its own request.
			await response.body?.cancel().catch(() => undefined);
			return null;
		}
		return {
			bytes: new Uint8Array(await response.arrayBuffer()),
			contentType: response.headers.get('content-type'),
			sourceUrl: link,
			// Counted from when the link was asked for, so it is never later than Dropbox's own.
			sourceUrlExpiresAt: new Date(asked + TEMPORARY_LINK_MS).toISOString(),
			...(metadata?.name ? { name: metadata.name } : {}),
		};
	} catch {
		return null;
	}
}

export const download: DropboxEndpoints['filesDownload'] = async (
	ctx,
	input,
) => {
	const linked = await viaTemporaryLink(ctx, input.path);
	// Dropbox's content endpoints take the arguments in the Dropbox-API-Arg
	// header, and the reply is the file itself: read as bytes so a PDF or image
	// survives.
	const { bytes, contentType } =
		linked ??
		(await makeAuthenticatedDropboxRequest<BinaryResponse>(
			'files/download',
			ctx,
			{
				method: 'POST',
				baseUrl: DROPBOX_CONTENT_BASE,
				extraHeaders: {
					'Dropbox-API-Arg': apiArg({ path: input.path }),
				},
				responseType: 'binary',
			},
		));

	await logEventFromContext(
		ctx,
		'dropbox.files.download',
		{ path: input.path },
		'completed',
	);
	// The link's metadata names the file; otherwise a path does, and an `id:` or `rev:` reference doesn't.
	const filename =
		linked?.name ??
		(input.path.startsWith('/') ? input.path.split('/').pop() : undefined);
	return toFileOutput(bytes, contentType, {
		...(filename ? { filename } : {}),
		...(linked
			? {
					sourceUrl: linked.sourceUrl,
					sourceUrlExpiresAt: linked.sourceUrlExpiresAt,
				}
			: {}),
	});
};

export const move: DropboxEndpoints['filesMove'] = async (ctx, input) => {
	const result = await makeAuthenticatedDropboxRequest<
		DropboxEndpointOutputs['filesMove']
	>('files/move_v2', ctx, {
		method: 'POST',
		body: input,
	});

	if (result.metadata && ctx.db.files) {
		try {
			const meta = result.metadata;
			if (meta['.tag'] === 'file') {
				await ctx.db.files.upsertByEntityId(meta.id, {
					...meta,
					client_modified: meta.client_modified
						? new Date(meta.client_modified)
						: null,
					server_modified: meta.server_modified
						? new Date(meta.server_modified)
						: null,
				});
			}
		} catch (error) {
			console.warn('Failed to update file in database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'dropbox.files.move',
		{ from_path: input.from_path, to_path: input.to_path },
		'completed',
	);
	return result;
};

export const upload: DropboxEndpoints['filesUpload'] = async (ctx, input) => {
	// Dropbox upload uses content.dropboxapi.com. Metadata goes in Dropbox-API-Arg header;
	// the request body is the raw file content (string/bytes), not JSON.
	if ((input.file === undefined) === (input.content === undefined)) {
		throw new DropboxAPIError(
			'Pass the file in file, or a text file in content: one of them.',
			'400',
		);
	}
	const body =
		input.file === undefined
			? input.content
			: (await resolveFileInput(input.file, { maxBytes: UPLOAD_MAX_BYTES }))
					.file;
	const result = await makeAuthenticatedDropboxRequest<
		DropboxEndpointOutputs['filesUpload']
	>('files/upload', ctx, {
		method: 'POST',
		baseUrl: DROPBOX_CONTENT_BASE,
		extraHeaders: {
			'Dropbox-API-Arg': apiArg({
				path: input.path,
				mode: input.mode ?? 'add',
				autorename: input.autorename ?? false,
				mute: input.mute ?? false,
				strict_conflict: input.strict_conflict ?? false,
			}),
			'Content-Type': 'application/octet-stream',
		},
		body,
	});

	if (result.id && ctx.db.files) {
		try {
			await ctx.db.files.upsertByEntityId(result.id, {
				...result,
				client_modified: result.client_modified
					? new Date(result.client_modified)
					: null,
				server_modified: result.server_modified
					? new Date(result.server_modified)
					: null,
			});
		} catch (error) {
			console.warn('Failed to save uploaded file to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'dropbox.files.upload',
		{ path: input.path },
		'completed',
	);
	return result;
};
