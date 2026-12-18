import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import { makeOnedriveRequest, UPLOAD_MAX_BYTES } from '../client';
import type { OnedriveEndpoints } from '../index';
import type { OnedriveEndpointOutputs } from './types';

function buildItemUrl(
	item_id: string,
	drive_id?: string,
	site_id?: string,
	user_id?: string,
	group_id?: string,
): string {
	if (site_id && drive_id)
		return `sites/${site_id}/drives/${drive_id}/items/${item_id}`;
	if (site_id) return `sites/${site_id}/drive/items/${item_id}`;
	if (group_id) return `groups/${group_id}/drive/items/${item_id}`;
	if (user_id) return `users/${user_id}/drive/items/${item_id}`;
	if (drive_id) return `drives/${drive_id}/items/${item_id}`;
	return `me/drive/items/${item_id}`;
}

function buildDriveRootUrl(
	drive_id?: string,
	site_id?: string,
	user_id?: string,
	group_id?: string,
): string {
	if (site_id && drive_id) return `sites/${site_id}/drives/${drive_id}`;
	if (site_id) return `sites/${site_id}/drive`;
	if (group_id) return `groups/${group_id}/drive`;
	if (user_id) return `users/${user_id}/drive`;
	if (drive_id) return `drives/${drive_id}`;
	return 'me/drive';
}

export const get: OnedriveEndpoints['itemsGet'] = async (ctx, input) => {
	const { item_id, drive_id, select_fields, expand_relations } = input;
	const query: Record<string, string | undefined> = {};
	if (select_fields?.length) query['$select'] = select_fields.join(',');
	if (expand_relations?.length) query['$expand'] = expand_relations.join(',');

	const url = buildItemUrl(item_id, drive_id);
	const result = await makeOnedriveRequest<OnedriveEndpointOutputs['itemsGet']>(
		url,
		ctx.key,
		{ method: 'GET', query },
	);

	if (result.id && ctx.db.driveItems) {
		try {
			// DB schema requires name:string but API returns name as optional; cast after spread to satisfy types while capturing passthrough fields
			await ctx.db.driveItems.upsertByEntityId(result.id, {
				...result,
			} as Parameters<typeof ctx.db.driveItems.upsertByEntityId>[1]);
		} catch (error) {
			console.warn('Failed to save drive item to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'onedrive.items.get',
		{ item_id },
		'completed',
	);
	return result;
};

export const updateMetadata: OnedriveEndpoints['itemsUpdateMetadata'] = async (
	ctx,
	input,
) => {
	const {
		item_id,
		drive_id,
		site_id,
		user_id,
		group_id,
		name,
		description,
		ifMatch,
		fileSystemInfo,
		parent_reference_id,
		parent_reference_drive_id,
		additional_properties,
	} = input;

	const url = buildItemUrl(item_id, drive_id, site_id, user_id, group_id);
	const body: Record<string, unknown> = {};
	if (name) body.name = name;
	if (description) body.description = description;
	if (fileSystemInfo) body.fileSystemInfo = fileSystemInfo;
	if (parent_reference_id || parent_reference_drive_id) {
		body.parentReference = {
			...(parent_reference_id && { id: parent_reference_id }),
			...(parent_reference_drive_id && { driveId: parent_reference_drive_id }),
		};
	}
	if (additional_properties) {
		Object.assign(body, additional_properties);
	}

	// Graph reads the condition from the If-Match header; as a query it was ignored.
	const result = await makeOnedriveRequest<
		OnedriveEndpointOutputs['itemsUpdateMetadata']
	>(url, ctx.key, {
		method: 'PATCH',
		body,
		...(ifMatch ? { headers: { 'If-Match': ifMatch } } : {}),
	});

	if (result.id && ctx.db.driveItems) {
		try {
			// DB schema requires name:string but API returns name as optional; cast after spread to satisfy types while capturing passthrough fields
			await ctx.db.driveItems.upsertByEntityId(result.id, {
				...result,
			} as Parameters<typeof ctx.db.driveItems.upsertByEntityId>[1]);
		} catch (error) {
			console.warn('Failed to update drive item in database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'onedrive.items.updateMetadata',
		{ item_id },
		'completed',
	);
	return result;
};

export const deleteItem: OnedriveEndpoints['itemsDelete'] = async (
	ctx,
	input,
) => {
	const { item_id, if_match } = input;

	// If-Match as a header: a stale etag makes Graph refuse the delete (412) instead of deleting a newer version.
	await makeOnedriveRequest<void>(`me/drive/items/${item_id}`, ctx.key, {
		method: 'DELETE',
		...(if_match ? { headers: { 'If-Match': if_match } } : {}),
	});

	await logEventFromContext(
		ctx,
		'onedrive.items.delete',
		{ item_id },
		'completed',
	);
	return { message: `Item ${item_id} deleted successfully` };
};

export const deletePermanently: OnedriveEndpoints['itemsDeletePermanently'] =
	async (ctx, input) => {
		const { item_id, drive_id } = input;

		await makeOnedriveRequest<void>(
			`drives/${drive_id}/items/${item_id}/permanentDelete`,
			ctx.key,
			{ method: 'POST' },
		);

		await logEventFromContext(
			ctx,
			'onedrive.items.deletePermanently',
			{ item_id, drive_id },
			'completed',
		);
		return { message: `Item ${item_id} permanently deleted successfully` };
	};

export const copy: OnedriveEndpoints['itemsCopy'] = async (ctx, input) => {
	const {
		item_id,
		name,
		site_id,
		user_id,
		drive_id,
		group_id,
		children_only,
		parent_reference,
		conflict_behavior,
		include_all_version_history,
	} = input;

	const driveRoot = buildDriveRootUrl(drive_id, site_id, user_id, group_id);
	const body: Record<string, unknown> = {};
	if (name) body.name = name;
	if (parent_reference) body.parentReference = parent_reference;
	if (children_only !== undefined) body.childrenOnly = children_only;
	if (conflict_behavior)
		body['@microsoft.graph.conflictBehavior'] = conflict_behavior;
	if (include_all_version_history !== undefined)
		body.includeAllVersionHistory = include_all_version_history;

	const response = await makeOnedriveRequest<{ location?: string }>(
		`${driveRoot}/items/${item_id}/copy`,
		ctx.key,
		{ method: 'POST', body },
	);

	await logEventFromContext(
		ctx,
		'onedrive.items.copy',
		{ item_id },
		'completed',
	);

	// Copy returns 202 Accepted with a monitor URL in the Location header
	return {
		message: 'Copy operation initiated',
		status_code: 202,
		monitor_url: response.location,
	};
};

export const move: OnedriveEndpoints['itemsMove'] = async (ctx, input) => {
	const {
		itemId,
		parentReference,
		name,
		siteId,
		userId,
		driveId,
		groupId,
		description,
	} = input;

	const url = buildItemUrl(itemId, driveId, siteId, userId, groupId);
	const body: Record<string, unknown> = { parentReference };
	if (name) body.name = name;
	if (description) body.description = description;

	const result = await makeOnedriveRequest<
		OnedriveEndpointOutputs['itemsMove']
	>(url, ctx.key, { method: 'PATCH', body });

	if (result.id && ctx.db.driveItems) {
		try {
			// DB schema requires name:string but API returns name as optional; cast after spread to satisfy types while capturing passthrough fields
			await ctx.db.driveItems.upsertByEntityId(result.id, {
				...result,
			} as Parameters<typeof ctx.db.driveItems.upsertByEntityId>[1]);
		} catch (error) {
			console.warn('Failed to update moved drive item in database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'onedrive.items.move',
		{ itemId },
		'completed',
	);
	return result;
};

export const restore: OnedriveEndpoints['itemsRestore'] = async (
	ctx,
	input,
) => {
	const { item_id, name, parent_reference_id } = input;

	const body: Record<string, unknown> = {};
	if (name) body.name = name;
	if (parent_reference_id) body.parentReference = { id: parent_reference_id };

	const result = await makeOnedriveRequest<
		OnedriveEndpointOutputs['itemsRestore']
	>(`me/drive/items/${item_id}/restore`, ctx.key, { method: 'POST', body });

	if (result.id && ctx.db.driveItems) {
		try {
			// DB schema requires name:string but API returns name as optional; cast after spread to satisfy types while capturing passthrough fields
			await ctx.db.driveItems.upsertByEntityId(result.id, {
				...result,
			} as Parameters<typeof ctx.db.driveItems.upsertByEntityId>[1]);
		} catch (error) {
			console.warn('Failed to save restored drive item to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'onedrive.items.restore',
		{ item_id },
		'completed',
	);
	return result;
};

export const search: OnedriveEndpoints['itemsSearch'] = async (ctx, input) => {
	const { q, top, expand, select, orderby, drive_id, skip_token } = input;

	const query: Record<string, string | number | undefined> = {};
	if (top !== undefined) query['$top'] = top;
	if (expand) query['$expand'] = expand;
	if (select) query['$select'] = select;
	if (orderby) query['$orderby'] = orderby;
	if (skip_token) query['$skiptoken'] = skip_token;

	const searchUrl = drive_id
		? `drives/${drive_id}/root/search(q='${encodeURIComponent(q)}')`
		: `me/drive/root/search(q='${encodeURIComponent(q)}')`;

	const result = await makeOnedriveRequest<
		OnedriveEndpointOutputs['itemsSearch']
	>(searchUrl, ctx.key, { method: 'GET', query });

	if (result.value?.length && ctx.db.driveItems) {
		try {
			for (const item of result.value) {
				if (item.id && typeof item.id === 'string') {
					// DB schema requires name:string but API returns name as optional; cast after spread to satisfy types while capturing passthrough fields
					await ctx.db.driveItems.upsertByEntityId(item.id, {
						...item,
					} as Parameters<typeof ctx.db.driveItems.upsertByEntityId>[1]);
				}
			}
		} catch (error) {
			console.warn('Failed to save search results to database:', error);
		}
	}

	await logEventFromContext(ctx, 'onedrive.items.search', { q }, 'completed');
	return result;
};

export const checkin: OnedriveEndpoints['itemsCheckin'] = async (
	ctx,
	input,
) => {
	const { drive_id, driveItem_id, comment, checkInAs } = input;

	const body: Record<string, unknown> = {};
	if (comment) body.comment = comment;
	if (checkInAs) body.checkInAs = checkInAs;

	await makeOnedriveRequest<void>(
		`drives/${drive_id}/items/${driveItem_id}/checkin`,
		ctx.key,
		{ method: 'POST', body },
	);

	await logEventFromContext(
		ctx,
		'onedrive.items.checkin',
		{ drive_id, driveItem_id },
		'completed',
	);
	return { message: `Item ${driveItem_id} checked in successfully` };
};

export const checkout: OnedriveEndpoints['itemsCheckout'] = async (
	ctx,
	input,
) => {
	const { drive_id, driveItem_id } = input;

	await makeOnedriveRequest<void>(
		`drives/${drive_id}/items/${driveItem_id}/checkout`,
		ctx.key,
		{ method: 'POST' },
	);

	await logEventFromContext(
		ctx,
		'onedrive.items.checkout',
		{ drive_id, driveItem_id },
		'completed',
	);
	return { message: `Item ${driveItem_id} checked out successfully` };
};

export const discardCheckout: OnedriveEndpoints['itemsDiscardCheckout'] =
	async (ctx, input) => {
		const { drive_id, driveItem_id } = input;

		await makeOnedriveRequest<void>(
			`drives/${drive_id}/items/${driveItem_id}/checkout`,
			ctx.key,
			{ method: 'DELETE' },
		);

		await logEventFromContext(
			ctx,
			'onedrive.items.discardCheckout',
			{ drive_id, driveItem_id },
			'completed',
		);
		return { message: `Checkout discarded for item ${driveItem_id}` };
	};

export const follow: OnedriveEndpoints['itemsFollow'] = async (ctx, input) => {
	const { drive_id, driveItem_id } = input;

	const result = await makeOnedriveRequest<
		OnedriveEndpointOutputs['itemsFollow']
	>(`drives/${drive_id}/items/${driveItem_id}/follow`, ctx.key, {
		method: 'POST',
	});

	if (result.id && ctx.db.driveItems) {
		try {
			// DB schema requires name:string but API returns name as optional; cast after spread to satisfy types while capturing passthrough fields
			await ctx.db.driveItems.upsertByEntityId(result.id, {
				...result,
			} as Parameters<typeof ctx.db.driveItems.upsertByEntityId>[1]);
		} catch (error) {
			console.warn('Failed to save followed drive item to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'onedrive.items.follow',
		{ drive_id, driveItem_id },
		'completed',
	);
	return result;
};

export const unfollow: OnedriveEndpoints['itemsUnfollow'] = async (
	ctx,
	input,
) => {
	const { id } = input;

	await makeOnedriveRequest<void>(`me/drive/items/${id}/unfollow`, ctx.key, {
		method: 'POST',
	});

	await logEventFromContext(
		ctx,
		'onedrive.items.unfollow',
		{ id },
		'completed',
	);
	return { message: `Item ${id} unfollowed successfully` };
};

export const getFollowed: OnedriveEndpoints['itemsGetFollowed'] = async (
	ctx,
	input,
) => {
	const { drive_id, driveItem_id } = input;

	const result = await makeOnedriveRequest<
		OnedriveEndpointOutputs['itemsGetFollowed']
	>(`drives/${drive_id}/items/${driveItem_id}`, ctx.key, { method: 'GET' });

	if (result.id && ctx.db.driveItems) {
		try {
			// DB schema requires name:string but API returns name as optional; cast after spread to satisfy types while capturing passthrough fields
			await ctx.db.driveItems.upsertByEntityId(result.id, {
				...result,
			} as Parameters<typeof ctx.db.driveItems.upsertByEntityId>[1]);
		} catch (error) {
			console.warn('Failed to save followed drive item to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'onedrive.items.getFollowed',
		{ drive_id, driveItem_id },
		'completed',
	);
	return result;
};

export const getVersions: OnedriveEndpoints['itemsGetVersions'] = async (
	ctx,
	input,
) => {
	const { item_id, drive_id, site_id, user_id, group_id } = input;

	const url = buildItemUrl(item_id, drive_id, site_id, user_id, group_id);
	const result = await makeOnedriveRequest<
		OnedriveEndpointOutputs['itemsGetVersions']
	>(`${url}/versions`, ctx.key, { method: 'GET' });

	await logEventFromContext(
		ctx,
		'onedrive.items.getVersions',
		{ item_id },
		'completed',
	);
	return result;
};

export const getThumbnails: OnedriveEndpoints['itemsGetThumbnails'] = async (
	ctx,
	input,
) => {
	const {
		item_id,
		drive_id,
		site_id,
		user_id,
		group_id,
		select,
		original_orientation,
	} = input;

	const url = buildItemUrl(item_id, drive_id, site_id, user_id, group_id);
	const query: Record<string, string | boolean | undefined> = {};
	if (select) query['$select'] = select;
	if (original_orientation !== undefined)
		query.originalOrientation = original_orientation;

	const result = await makeOnedriveRequest<
		OnedriveEndpointOutputs['itemsGetThumbnails']
	>(`${url}/thumbnails`, ctx.key, { method: 'GET', query });

	await logEventFromContext(
		ctx,
		'onedrive.items.getThumbnails',
		{ item_id },
		'completed',
	);
	return result;
};

// How long the bytes behind an item's own download link may take to arrive.
const LINK_DOWNLOAD_TIMEOUT_MS = 120_000;

type ItemLink = {
	name?: string;
	file?: { mimeType?: string };
	'@microsoft.graph.downloadUrl'?: string;
};

/**
 * The file's bytes from its own pre-signed link, which Graph puts on the item
 * (`@microsoft.graph.downloadUrl`): a short-lived address that needs no token,
 * which the result passes on as `sourceUrl`. The item is read without $select,
 * because Graph leaves the link out of a selected item. Null when the item has
 * no link (a folder or package) or the bytes can't be read from it; the caller
 * then downloads through /content as before. A missing item fails here, as it
 * would there.
 */
async function viaDownloadUrl(
	token: string,
	itemUrl: string,
): Promise<{
	bytes: Uint8Array;
	contentType: string | null;
	name?: string;
	sourceUrl: string;
} | null> {
	const item = await makeOnedriveRequest<ItemLink>(itemUrl, token, {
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
			// Freed before the fallback starts its own request.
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

export const download: OnedriveEndpoints['itemsDownload'] = async (
	ctx,
	input,
) => {
	const { item_id, drive_id, user_id, format, if_none_match, file_name } =
		input;

	const url = buildItemUrl(item_id, drive_id, undefined, user_id);
	const query: Record<string, string | undefined> = {};
	if (format) query.format = format;
	// If-None-Match as a header: Graph answers 304 when the file still has that etag.
	const headers: Record<string, string> | undefined = if_none_match
		? { 'If-None-Match': if_none_match }
		: undefined;

	// A conversion or a conditional read has no pre-signed link: /content does those.
	const linked =
		format || if_none_match ? null : await viaDownloadUrl(ctx.key, url);
	const { bytes, contentType } =
		linked ??
		(await makeOnedriveRequest<BinaryResponse>(`${url}/content`, ctx.key, {
			method: 'GET',
			query,
			responseType: 'binary',
			...(headers ? { headers } : {}),
		}));

	await logEventFromContext(
		ctx,
		'onedrive.items.download',
		{ item_id },
		'completed',
	);
	return toFileOutput(bytes, contentType, {
		// The item's own name when the call gives none, so the file is kept and handed on under it.
		filename: file_name ?? linked?.name,
		...(linked ? { sourceUrl: linked.sourceUrl } : {}),
	});
};

export const downloadByPath: OnedriveEndpoints['itemsDownloadByPath'] = async (
	ctx,
	input,
) => {
	const { item_path, file_name } = input;

	const linked = await viaDownloadUrl(ctx.key, `me/drive/root:/${item_path}`);
	const { bytes, contentType } =
		linked ??
		(await makeOnedriveRequest<BinaryResponse>(
			`me/drive/root:/${item_path}:/content`,
			ctx.key,
			{ method: 'GET', responseType: 'binary' },
		));

	await logEventFromContext(
		ctx,
		'onedrive.items.downloadByPath',
		{ item_path },
		'completed',
	);
	return toFileOutput(bytes, contentType, {
		// The item's own name when the call gives none, so the file is kept and handed on under it.
		filename: file_name ?? linked?.name ?? item_path.split('/').pop(),
		...(linked ? { sourceUrl: linked.sourceUrl } : {}),
	});
};

export const downloadAsFormat: OnedriveEndpoints['itemsDownloadAsFormat'] =
	async (ctx, input) => {
		const { path_and_filename, format, file_name } = input;

		const { bytes, contentType } = await makeOnedriveRequest<BinaryResponse>(
			`me/drive/root:/${path_and_filename}:/content`,
			ctx.key,
			{ method: 'GET', query: { format }, responseType: 'binary' },
		);

		await logEventFromContext(
			ctx,
			'onedrive.items.downloadAsFormat',
			{ path_and_filename, format },
			'completed',
		);
		return toFileOutput(bytes, contentType, { filename: file_name });
	};

export const downloadVersion: OnedriveEndpoints['itemsDownloadVersion'] =
	async (ctx, input) => {
		const { item_id, version_id, drive_id, file_name } = input;

		const url = buildItemUrl(item_id, drive_id);
		const { bytes, contentType } = await makeOnedriveRequest<BinaryResponse>(
			`${url}/versions/${version_id}/content`,
			ctx.key,
			{ method: 'GET', responseType: 'binary' },
		);

		await logEventFromContext(
			ctx,
			'onedrive.items.downloadVersion',
			{ item_id, version_id },
			'completed',
		);
		return toFileOutput(bytes, contentType, { filename: file_name });
	};

export const updateContent: OnedriveEndpoints['itemsUpdateContent'] = async (
	ctx,
	input,
) => {
	const {
		item_id,
		drive_id,
		site_id,
		user_id,
		group_id,
		content,
		file,
		if_match_etag,
		if_none_match_etag,
		description,
		file_system_info,
		conflict_behavior,
	} = input;
	if (content === undefined && file === undefined) {
		throw new Error(
			'items.updateContent needs the new content: content (text) or file.',
		);
	}

	const url = buildItemUrl(item_id, drive_id, site_id, user_id, group_id);
	const query: Record<string, string | undefined> = {};
	// Conditions go as headers: Graph ignored them as a query, so a stale etag never stopped an overwrite.
	const conditions: Record<string, string> = {
		...(if_match_etag ? { 'If-Match': if_match_etag } : {}),
		...(if_none_match_etag ? { 'If-None-Match': if_none_match_etag } : {}),
	};
	if (conflict_behavior)
		query['@microsoft.graph.conflictBehavior'] = conflict_behavior;

	// The file's own bytes, sent as they are. This used to PUT the item's
	// metadata as JSON to /content, which replaced the file with that JSON.
	const body =
		file !== undefined
			? new Blob([
					(
						await resolveFileInput(file, {
							maxBytes: UPLOAD_MAX_BYTES,
							fallbackName: 'file',
						})
					).bytes,
				])
			: (content as string);
	let result = await makeOnedriveRequest<
		OnedriveEndpointOutputs['itemsUpdateContent']
	>(`${url}/content`, ctx.key, {
		method: 'PUT',
		body,
		contentType:
			file !== undefined
				? 'application/octet-stream'
				: 'text/plain; charset=utf-8',
		query,
		...(Object.keys(conditions).length ? { headers: conditions } : {}),
	});

	// A description or the file's own times are the item's, not its content's.
	if (description !== undefined || file_system_info) {
		result = await makeOnedriveRequest<
			OnedriveEndpointOutputs['itemsUpdateContent']
		>(url, ctx.key, {
			method: 'PATCH',
			body: {
				...(description !== undefined ? { description } : {}),
				...(file_system_info ? { fileSystemInfo: file_system_info } : {}),
			},
		});
	}

	await logEventFromContext(
		ctx,
		'onedrive.items.updateContent',
		{ item_id },
		'completed',
	);
	return result;
};

export const preview: OnedriveEndpoints['itemsPreview'] = async (
	ctx,
	input,
) => {
	const { item_id, site_id, user_id, drive_id, group_id, page, zoom } = input;

	const url = buildItemUrl(item_id, drive_id, site_id, user_id, group_id);
	const body: Record<string, unknown> = {};
	if (page !== undefined) body.page = page;
	if (zoom !== undefined) body.zoom = zoom;

	const result = await makeOnedriveRequest<
		OnedriveEndpointOutputs['itemsPreview']
	>(`${url}/preview`, ctx.key, { method: 'POST', body });

	await logEventFromContext(
		ctx,
		'onedrive.items.preview',
		{ item_id },
		'completed',
	);
	return result;
};

export const getDriveItemBySharingUrl: OnedriveEndpoints['itemsGetDriveItemBySharingUrl'] =
	async (ctx, input) => {
		const {
			sharing_url,
			share_id_or_encoded_url,
			prefer_redeem,
			select_fields,
			expand_children,
		} = input;

		const rawUrl = sharing_url || share_id_or_encoded_url || '';
		// Encode the sharing URL per Microsoft Graph specification
		const encodedUrl = rawUrl.startsWith('u!')
			? rawUrl
			: `u!${Buffer.from(rawUrl).toString('base64').replace(/=/g, '').replace(/\//g, '_').replace(/\+/g, '-')}`;

		const query: Record<string, string | undefined> = {};
		if (select_fields?.length) query['$select'] = select_fields.join(',');
		if (expand_children) query['$expand'] = 'children';
		if (prefer_redeem) query.prefer = prefer_redeem;

		const result = await makeOnedriveRequest<
			OnedriveEndpointOutputs['itemsGetDriveItemBySharingUrl']
		>(`shares/${encodedUrl}/driveItem`, ctx.key, { method: 'GET', query });

		if (result.id && ctx.db.driveItems) {
			try {
				// DB schema requires name:string but API returns name as optional; cast after spread to satisfy types while capturing passthrough fields
				await ctx.db.driveItems.upsertByEntityId(result.id, {
					...result,
				} as Parameters<typeof ctx.db.driveItems.upsertByEntityId>[1]);
			} catch (error) {
				console.warn('Failed to save shared drive item to database:', error);
			}
		}

		await logEventFromContext(
			ctx,
			'onedrive.items.getDriveItemBySharingUrl',
			{},
			'completed',
		);
		return result;
	};

export const listFolderChildren: OnedriveEndpoints['itemsListFolderChildren'] =
	async (ctx, input) => {
		const { top, expand, select, orderby, site_id, drive_id, folder_item_id } =
			input;

		const query: Record<string, string | number | undefined> = {};
		if (top !== undefined) query['$top'] = top;
		if (expand?.length) query['$expand'] = expand.join(',');
		if (select?.length) query['$select'] = select.join(',');
		if (orderby) query['$orderby'] = orderby;

		let url: string;
		if (folder_item_id) {
			if (drive_id) {
				url = `drives/${drive_id}/items/${folder_item_id}/children`;
			} else if (site_id) {
				url = `sites/${site_id}/drive/items/${folder_item_id}/children`;
			} else {
				url = `me/drive/items/${folder_item_id}/children`;
			}
		} else {
			if (drive_id) {
				url = `drives/${drive_id}/root/children`;
			} else if (site_id) {
				url = `sites/${site_id}/drive/root/children`;
			} else {
				url = 'me/drive/root/children';
			}
		}

		const result = await makeOnedriveRequest<
			OnedriveEndpointOutputs['itemsListFolderChildren']
		>(url, ctx.key, { method: 'GET', query });

		if (result.value?.length && ctx.db.driveItems) {
			try {
				for (const item of result.value) {
					if (item.id && typeof item.id === 'string') {
						// DB schema requires name:string but API returns name as optional; cast after spread to satisfy types while capturing passthrough fields
						await ctx.db.driveItems.upsertByEntityId(item.id, {
							...item,
						} as Parameters<typeof ctx.db.driveItems.upsertByEntityId>[1]);
					}
				}
			} catch (error) {
				console.warn('Failed to save folder children to database:', error);
			}
		}

		await logEventFromContext(
			ctx,
			'onedrive.items.listFolderChildren',
			{},
			'completed',
		);
		return result;
	};

export const listActivities: OnedriveEndpoints['itemsListActivities'] = async (
	ctx,
	input,
) => {
	const { item_id, drive_id, top, skip, expand, filter, select, orderby } =
		input;

	const query: Record<string, string | number | undefined> = {};
	if (top !== undefined) query['$top'] = top;
	if (skip) query['$skip'] = skip;
	if (expand?.length) query['$expand'] = expand.join(',');
	if (filter) query['$filter'] = filter;
	if (select?.length) query['$select'] = select.join(',');
	if (orderby) query['$orderby'] = orderby;

	const result = await makeOnedriveRequest<
		OnedriveEndpointOutputs['itemsListActivities']
	>(`drives/${drive_id}/items/${item_id}/activities`, ctx.key, {
		method: 'GET',
		query,
	});

	await logEventFromContext(
		ctx,
		'onedrive.items.listActivities',
		{ item_id, drive_id },
		'completed',
	);
	return result;
};
