import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import { makeGraphRequest, resolveSiteGuid } from '../client';
import type { SharepointEndpoints } from '../index';
import type { SharepointEndpointOutputs } from './types';

// The most one upload sends: Graph's simple upload. A larger file needs an upload session.
const UPLOAD_MAX_BYTES = 25 * 1024 * 1024;
// How long the bytes behind an item's own download link may take to arrive.
const LINK_DOWNLOAD_TIMEOUT_MS = 120_000;

export const upload: SharepointEndpoints['filesUpload'] = async (
	ctx,
	input,
) => {
	const siteId = await resolveSiteGuid(
		(await ctx.keys.get_site_id()) ?? ctx.options?.siteId ?? '',
		ctx.key,
	);
	const folderPath = input.folder_server_relative_url.replace(/^\/+/, '');
	if (input.content_text === undefined && input.content_base64 === undefined) {
		throw new Error(
			'files.upload needs the file: content_text (text) or content_base64.',
		);
	}
	// The file itself: base64 is decoded, not saved as text, and sent with a type
	// the request layer leaves as it is.
	const fileBody =
		input.content_base64 !== undefined
			? new Blob([
					(
						await resolveFileInput(
							{ base64: input.content_base64, filename: input.file_name },
							{ maxBytes: UPLOAD_MAX_BYTES, fallbackName: input.file_name },
						)
					).bytes,
				])
			: (input.content_text as string);

	const result = await makeGraphRequest<
		SharepointEndpointOutputs['filesUpload']
	>(
		`/sites/${siteId}/drive/root:/${folderPath}/${encodeURIComponent(input.file_name)}:/content`,
		ctx.key,
		{
			method: 'PUT',
			body: fileBody,
			mediaType:
				input.content_base64 !== undefined
					? 'application/octet-stream'
					: 'text/plain; charset=utf-8',
			// overwrite: false refuses to replace a file of that name; Graph replaces by default.
			query:
				input.overwrite === false
					? { '@microsoft.graph.conflictBehavior': 'fail' }
					: undefined,
		},
	);

	if (result.id && ctx.db.files) {
		try {
			await ctx.db.files.upsertByEntityId(result.id, {
				id: result.id,
				name: result.name,
				serverRelativeUrl: result.webUrl,
				timeCreated: result.createdDateTime,
				timeLastModified: result.lastModifiedDateTime,
				createdAt: new Date(),
			});
		} catch (error) {
			console.warn('Failed to save uploaded file to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'sharepoint.files.upload',
		{
			folder_server_relative_url: input.folder_server_relative_url,
			file_name: input.file_name,
		},
		'completed',
	);
	return result;
};

type DriveItemLink = {
	name?: string;
	file?: { mimeType?: string };
	'@microsoft.graph.downloadUrl'?: string;
};

/**
 * The file's bytes from its own pre-signed link, which Graph puts on the item:
 * a short-lived address that needs no token, passed on as `sourceUrl`. The item
 * is read without $select, because Graph leaves the link out of a selected item.
 * Null when there is no https link or it can't be read; the caller then
 * downloads through /content. A missing item fails here, as it would there.
 */
async function viaDownloadUrl(
	token: string,
	itemPath: string,
): Promise<{
	bytes: Uint8Array;
	contentType: string | null;
	name?: string;
	sourceUrl: string;
} | null> {
	const item = await makeGraphRequest<DriveItemLink>(itemPath, token, {
		method: 'GET',
	});
	const link = item['@microsoft.graph.downloadUrl'];
	if (!link?.startsWith('https://')) return null;
	try {
		// No Authorization header: the link is its own credential.
		const response = await fetch(link, {
			signal: AbortSignal.timeout(LINK_DOWNLOAD_TIMEOUT_MS),
		});
		if (!response.ok) {
			await response.body?.cancel().catch(() => undefined);
			return null;
		}
		const bytes = new Uint8Array(await response.arrayBuffer());
		const served = response.headers.get('content-type');
		// The download host serves most files as octet-stream; the item knows better.
		const contentType =
			served && !/octet-stream/i.test(served)
				? served
				: (item.file?.mimeType ?? served);
		return {
			bytes,
			contentType,
			...(item.name ? { name: item.name } : {}),
			sourceUrl: link,
		};
	} catch {
		return null;
	}
}

export const download: SharepointEndpoints['filesDownload'] = async (
	ctx,
	input,
) => {
	const siteId = await resolveSiteGuid(
		(await ctx.keys.get_site_id()) ?? ctx.options?.siteId ?? '',
		ctx.key,
	);
	const drivePath = input.server_relative_url.replace(/^\/+/, '');
	const itemPath = `/sites/${siteId}/drive/root:/${drivePath}`;

	// As bytes, never decoded as text: a PDF or a photo read as text is lost.
	const linked = await viaDownloadUrl(ctx.key, itemPath);
	const { bytes, contentType } =
		linked ??
		(await makeGraphRequest<BinaryResponse>(`${itemPath}:/content`, ctx.key, {
			method: 'GET',
			responseType: 'binary',
		}));

	await logEventFromContext(
		ctx,
		'sharepoint.files.download',
		{ ...input },
		'completed',
	);
	return toFileOutput(bytes, contentType, {
		filename: linked?.name ?? drivePath.split('/').pop() ?? undefined,
		...(linked ? { sourceUrl: linked.sourceUrl } : {}),
	});
};

export const listInFolder: SharepointEndpoints['filesListInFolder'] = async (
	ctx,
	input,
) => {
	const siteId = await resolveSiteGuid(
		(await ctx.keys.get_site_id()) ?? ctx.options?.siteId ?? '',
		ctx.key,
	);
	const folderPath = input.folder_server_relative_url.replace(/^\/+/, '');
	const query: Record<string, string | number | boolean | undefined> = {};
	if (input.filter) query['$filter'] = input.filter;
	if (input.select) query['$select'] = input.select;

	const result = await makeGraphRequest<
		SharepointEndpointOutputs['filesListInFolder']
	>(`/sites/${siteId}/drive/root:/${folderPath}:/children`, ctx.key, {
		method: 'GET',
		query,
	});

	if (result.value && ctx.db.files) {
		try {
			for (const file of result.value) {
				if (file.id && file.file) {
					await ctx.db.files.upsertByEntityId(file.id, {
						id: file.id,
						name: file.name,
						serverRelativeUrl: file.webUrl,
						timeCreated: file.createdDateTime,
						timeLastModified: file.lastModifiedDateTime,
					});
				}
			}
		} catch (error) {
			console.warn('Failed to save files to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'sharepoint.files.listInFolder',
		{ ...input },
		'completed',
	);
	return result;
};

export const recycle: SharepointEndpoints['filesRecycle'] = async (
	ctx,
	input,
) => {
	const siteId = await resolveSiteGuid(
		(await ctx.keys.get_site_id()) ?? ctx.options?.siteId ?? '',
		ctx.key,
	);
	const drivePath = input.server_relative_url.replace(/^\/+/, '');

	// Resolve file ID before deletion so we can remove the DB record by entity ID
	const file = await makeGraphRequest<{ id?: string }>(
		`/sites/${siteId}/drive/root:/${drivePath}`,
		ctx.key,
		{ method: 'GET', query: { $select: 'id' } },
	);

	await makeGraphRequest(`/sites/${siteId}/drive/root:/${drivePath}`, ctx.key, {
		method: 'DELETE',
	});

	if (ctx.db.files && file.id) {
		try {
			await ctx.db.files.deleteByEntityId(file.id);
		} catch (error) {
			console.warn('Failed to delete file from database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'sharepoint.files.recycle',
		{ ...input },
		'completed',
	);
	return { value: undefined };
};

export const checkIn: SharepointEndpoints['filesCheckIn'] = async (
	ctx,
	input,
) => {
	const siteId = await resolveSiteGuid(
		(await ctx.keys.get_site_id()) ?? ctx.options?.siteId ?? '',
		ctx.key,
	);
	const drivePath = input.server_relative_path.replace(/^\/+/, '');

	const item = await makeGraphRequest<{ id?: string }>(
		`/sites/${siteId}/drive/root:/${drivePath}`,
		ctx.key,
		{ method: 'GET', query: { $select: 'id' } },
	);

	await makeGraphRequest(
		`/sites/${siteId}/drive/items/${item.id}/checkin`,
		ctx.key,
		{
			method: 'POST',
			body: {
				comment: input.comment ?? '',
				checkInAs: input.checkintype === 0 ? 'unspecified' : 'published',
			},
		},
	);

	if (item.id && ctx.db.files) {
		try {
			const existing = await ctx.db.files.findByEntityId(item.id);
			await ctx.db.files.upsertByEntityId(item.id, {
				...(existing?.data ?? {}),
				id: item.id,
				checkOutType: 0, // 0 = checked in
				modifiedAt: new Date(),
			});
		} catch (error) {
			console.warn('Failed to update file check-in status in database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'sharepoint.files.checkIn',
		{ ...input },
		'completed',
	);
	return {
		status: 200,
		message: 'File checked in successfully',
		server_relative_path: input.server_relative_path,
	};
};

export const checkOut: SharepointEndpoints['filesCheckOut'] = async (
	ctx,
	input,
) => {
	const siteId = await resolveSiteGuid(
		(await ctx.keys.get_site_id()) ?? ctx.options?.siteId ?? '',
		ctx.key,
	);
	const drivePath = input.server_relative_path.replace(/^\/+/, '');

	const item = await makeGraphRequest<{ id?: string }>(
		`/sites/${siteId}/drive/root:/${drivePath}`,
		ctx.key,
		{ method: 'GET', query: { $select: 'id' } },
	);

	await makeGraphRequest(
		`/sites/${siteId}/drive/items/${item.id}/checkout`,
		ctx.key,
		{ method: 'POST' },
	);

	if (item.id && ctx.db.files) {
		try {
			const existing = await ctx.db.files.findByEntityId(item.id);
			await ctx.db.files.upsertByEntityId(item.id, {
				...(existing?.data ?? {}),
				id: item.id,
				checkOutType: 1, // 1 = exclusive check out
				modifiedAt: new Date(),
			});
		} catch (error) {
			console.warn(
				'Failed to update file check-out status in database:',
				error,
			);
		}
	}

	await logEventFromContext(
		ctx,
		'sharepoint.files.checkOut',
		{ ...input },
		'completed',
	);
	return {
		message: 'File checked out successfully',
		server_relative_path: input.server_relative_path,
	};
};

export const undoCheckout: SharepointEndpoints['filesUndoCheckout'] = async (
	ctx,
	input,
) => {
	const siteId = await resolveSiteGuid(
		(await ctx.keys.get_site_id()) ?? ctx.options?.siteId ?? '',
		ctx.key,
	);
	const drivePath = input.server_relative_path.replace(/^\/+/, '');

	const item = await makeGraphRequest<{ id?: string }>(
		`/sites/${siteId}/drive/root:/${drivePath}`,
		ctx.key,
		{ method: 'GET', query: { $select: 'id' } },
	);

	await makeGraphRequest(
		`/sites/${siteId}/drive/items/${item.id}/discardCheckout`,
		ctx.key,
		{ method: 'POST' },
	);

	if (item.id && ctx.db.files) {
		try {
			const existing = await ctx.db.files.findByEntityId(item.id);
			await ctx.db.files.upsertByEntityId(item.id, {
				...(existing?.data ?? {}),
				id: item.id,
				checkOutType: 0, // 0 = checked in (undo restores to checked-in state)
				modifiedAt: new Date(),
			});
		} catch (error) {
			console.warn(
				'Failed to update file undo-checkout status in database:',
				error,
			);
		}
	}

	await logEventFromContext(
		ctx,
		'sharepoint.files.undoCheckout',
		{ ...input },
		'completed',
	);
	return {
		message: 'File checkout undone successfully',
		server_relative_path: input.server_relative_path,
	};
};

export const getFile: SharepointEndpoints['filesGet'] = async (ctx, input) => {
	const siteId = await resolveSiteGuid(
		(await ctx.keys.get_site_id()) ?? ctx.options?.siteId ?? '',
		ctx.key,
	);
	const drivePath = input.server_relative_url.replace(/^\/+/, '');

	const result = await makeGraphRequest<SharepointEndpointOutputs['filesGet']>(
		`/sites/${siteId}/drive/root:/${drivePath}`,
		ctx.key,
		{ method: 'GET' },
	);

	if (result.id && ctx.db.files) {
		try {
			await ctx.db.files.upsertByEntityId(result.id, {
				id: result.id,
				name: result.name,
				serverRelativeUrl: result.webUrl,
				timeCreated: result.createdDateTime,
				timeLastModified: result.lastModifiedDateTime,
			});
		} catch (error) {
			console.warn('Failed to save file to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'sharepoint.files.get',
		{ ...input },
		'completed',
	);
	return result;
};
