import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import { BoxAPIError, makeBoxRequest, makeBoxUploadRequest } from '../client';
import type { BoxBoundEndpoints, BoxEndpoints } from '../index';
import type { BoxEndpointOutputs } from './types';

const UPLOAD_MAX_BYTES = 25 * 1024 * 1024;

export const get: BoxEndpoints['filesGet'] = async (ctx, input) => {
	const { file_id, ...query } = input;
	const result = await makeBoxRequest<BoxEndpointOutputs['filesGet']>(
		`files/${file_id}`,
		ctx.key,
		{
			method: 'GET',
			query,
		},
	);

	if (result.id && ctx.db.files) {
		try {
			await ctx.db.files.upsertByEntityId(result.id, result);
		} catch (error) {
			console.warn('Failed to save file to database:', error);
		}
	}

	await logEventFromContext(ctx, 'box.files.get', { ...input }, 'completed');
	return result;
};

export const copy: BoxEndpoints['filesCopy'] = async (ctx, input) => {
	const { file_id, ...body } = input;
	const result = await makeBoxRequest<BoxEndpointOutputs['filesCopy']>(
		`files/${file_id}/copy`,
		ctx.key,
		{
			method: 'POST',
			body: body,
		},
	);

	if (result.id && ctx.db.files) {
		try {
			await ctx.db.files.upsertByEntityId(result.id, result);
		} catch (error) {
			console.warn('Failed to save copied file to database:', error);
		}
	}

	await logEventFromContext(ctx, 'box.files.copy', { ...input }, 'completed');
	return result;
};

export const deleteFile: BoxEndpoints['filesDelete'] = async (ctx, input) => {
	const { file_id, if_match } = input;
	await makeBoxRequest<void>(`files/${file_id}`, ctx.key, {
		method: 'DELETE',
		headers: if_match ? { 'If-Match': if_match } : undefined,
	});

	if (ctx.db.files) {
		try {
			await ctx.db.files.deleteByEntityId(file_id);
		} catch (error) {
			console.warn('Failed to delete file from database:', error);
		}
	}

	await logEventFromContext(ctx, 'box.files.delete', { ...input }, 'completed');
	return { success: true };
};

const BOX_CONTENT_BASE = 'https://api.box.com/2.0';
// How long Box may take to answer the content request, and the download host to send the bytes.
const REDIRECT_TIMEOUT_MS = 30_000;
const LINK_DOWNLOAD_TIMEOUT_MS = 120_000;

/**
 * Box answers files/{id}/content with a 302 to a short-lived download address
 * on its own host (dl.boxcloud.com). Read without following it, that Location
 * is a link anyone can download the file from for a few minutes; the result
 * passes it on as `sourceUrl`. Null when Box answers anything else (a 202
 * while the file isn't ready yet, an error) or the bytes can't be read from
 * the link: the caller then downloads as before, with the client's own error
 * and token handling.
 */
async function viaDownloadLink(
	token: string,
	fileId: string,
	version: string | undefined,
): Promise<{
	bytes: Uint8Array;
	contentType: string | null;
	sourceUrl: string;
} | null> {
	const query = version ? `?version=${encodeURIComponent(version)}` : '';
	try {
		const redirect = await fetch(
			`${BOX_CONTENT_BASE}/files/${encodeURIComponent(fileId)}/content${query}`,
			{
				headers: { Authorization: `Bearer ${token}` },
				redirect: 'manual',
				signal: AbortSignal.timeout(REDIRECT_TIMEOUT_MS),
			},
		);
		const location = redirect.headers.get('location');
		await redirect.body?.cancel().catch(() => undefined);
		if (redirect.status !== 302 || !location?.startsWith('https://'))
			return null;
		// No Authorization header: the link is its own credential.
		const response = await fetch(location, {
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
			sourceUrl: location,
		};
	} catch {
		return null;
	}
}

export const download: BoxEndpoints['filesDownload'] = async (ctx, input) => {
	const { file_id, ...query } = input;
	// The content carries no name, so the file is read for it first. A missing
	// file or a refused token fails here, through the client, as before.
	const { name } = await makeBoxRequest<{ name?: string }>(
		`files/${file_id}`,
		ctx.key,
		{ method: 'GET', query: { fields: 'name' } },
	);
	const linked = await viaDownloadLink(ctx.key, file_id, query.version);
	// Read as bytes: decoding a PDF or image as text corrupts it.
	const { bytes, contentType } =
		linked ??
		(await makeBoxRequest<BinaryResponse>(`files/${file_id}/content`, ctx.key, {
			method: 'GET',
			query,
			responseType: 'binary',
		}));

	await logEventFromContext(
		ctx,
		'box.files.download',
		{ ...input },
		'completed',
	);
	return toFileOutput(bytes, contentType, {
		...(name ? { filename: name } : {}),
		...(linked ? { sourceUrl: linked.sourceUrl } : {}),
	});
};

export const search: BoxEndpoints['filesSearch'] = async (ctx, input) => {
	const result = await makeBoxRequest<BoxEndpointOutputs['filesSearch']>(
		'search',
		ctx.key,
		{
			method: 'GET',
			query: {
				...input,
				type: 'file',
			},
		},
	);

	if (result.entries && ctx.db.files) {
		try {
			for (const entry of result.entries) {
				if (entry.id) {
					// any: ctx.endpoints is typed as the generic plugin context; cast needed to access Box-specific bound methods
					const endpoints = ctx.endpoints as BoxBoundEndpoints;
					await endpoints.files.get({ file_id: entry.id });
				}
			}
		} catch (error) {
			console.warn('Failed to save search results to database:', error);
		}
	}

	await logEventFromContext(ctx, 'box.files.search', { ...input }, 'completed');
	return result;
};

export const share: BoxEndpoints['filesShare'] = async (ctx, input) => {
	const { file_id, shared_link } = input;
	const result = await makeBoxRequest<BoxEndpointOutputs['filesShare']>(
		`files/${file_id}`,
		ctx.key,
		{
			method: 'PUT',
			body: { shared_link },
			query: { fields: 'shared_link' },
		},
	);

	if (result.id && ctx.db.files) {
		try {
			await ctx.db.files.upsertByEntityId(result.id, result);
		} catch (error) {
			console.warn('Failed to save shared file to database:', error);
		}
	}

	await logEventFromContext(ctx, 'box.files.share', { ...input }, 'completed');
	return result;
};

export const upload: BoxEndpoints['filesUpload'] = async (ctx, input) => {
	const { name, parent_id, content, file, ...rest } = input;
	if ((file === undefined) === (content === undefined)) {
		throw new BoxAPIError(
			'Pass the file in file, or a text file in content: one of them.',
		);
	}
	const result = await makeBoxUploadRequest<BoxEndpointOutputs['filesUpload']>(
		'files/content',
		ctx.key,
		{
			attributes: { name, parent: { id: parent_id }, ...rest },
			content:
				file === undefined
					? (content ?? '')
					: (await resolveFileInput(file, { maxBytes: UPLOAD_MAX_BYTES }))
							.bytes,
			fileName: name,
		},
	);

	if (result.entries && ctx.db.files) {
		try {
			for (const file of result.entries) {
				if (file.id) {
					// any: ctx.endpoints is typed as the generic plugin context; cast needed to access Box-specific bound methods
					const endpoints = ctx.endpoints as BoxBoundEndpoints;
					await endpoints.files.get({ file_id: file.id });
				}
			}
		} catch (error) {
			console.warn('Failed to save uploaded file to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'box.files.upload',
		{ name, parent_id },
		'completed',
	);
	return result;
};
