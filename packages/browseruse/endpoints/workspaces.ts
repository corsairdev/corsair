import { resolveFileInput } from 'corsair/http';
import { BrowserUseAPIError, send } from '../client';
import { fetchStored, putFile, WORKSPACE_LINK_MS } from './files';
import type { BrowserUseSaveContext } from './save';
import { logDone } from './save';
import type { BrowserUseEndpointInputs } from './types';
import {
	BrowserUseEndpointInputSchemas as Input,
	MAX_FILE_BYTES,
	BrowserUseEndpointOutputSchemas as Output,
	UploadGrants,
} from './types';

const workspacePath = (id: string, rest = '') =>
	`/workspaces/${encodeURIComponent(id)}${rest}`;

/** Pass its id as `workspaceId` in `runs.create`, so files can be there before the first run. */
export async function workspacesCreate(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['workspacesCreate'],
) {
	const body = Input.workspacesCreate.parse(input);
	const result = Output.workspacesCreate.parse(
		await send(ctx, '/workspaces', { method: 'POST', body }),
	);
	await logDone(ctx, 'workspaces.create');
	return result;
}

export async function workspacesGet(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['workspacesGet'],
) {
	const { id } = Input.workspacesGet.parse(input);
	const result = Output.workspacesGet.parse(await send(ctx, workspacePath(id)));
	await logDone(ctx, 'workspaces.get');
	return result;
}

export async function workspacesUpdate(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['workspacesUpdate'],
) {
	const { id, ...body } = Input.workspacesUpdate.parse(input);
	const result = Output.workspacesUpdate.parse(
		await send(ctx, workspacePath(id), { method: 'PATCH', body }),
	);
	await logDone(ctx, 'workspaces.update');
	return result;
}

/** Answers 204 for an unknown id too. */
export async function workspacesDelete(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['workspacesDelete'],
) {
	const { id } = Input.workspacesDelete.parse(input);
	await send(ctx, workspacePath(id), { method: 'DELETE' });
	const result = Output.workspacesDelete.parse({ id, deleted: true });
	await logDone(ctx, 'workspaces.delete');
	return result;
}

export async function workspacesGetSize(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['workspacesGetSize'],
) {
	const { id } = Input.workspacesGetSize.parse(input);
	const result = Output.workspacesGetSize.parse(
		await send(ctx, workspacePath(id, '/size')),
	);
	await logDone(ctx, 'workspaces.getSize');
	return result;
}

export async function workspacesListFiles(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['workspacesListFiles'],
) {
	const { id, ...query } = Input.workspacesListFiles.parse(input);
	const result = Output.workspacesListFiles.parse(
		await send(ctx, workspacePath(id, '/files'), { query }),
	);
	await logDone(ctx, 'workspaces.listFiles');
	return result;
}

/**
 * Asks for an upload link, then sends the bytes to it. The agent finds the file
 * under `uploads/`. It never replaces a file: that takes `deleteFile`, which is
 * destructive, first.
 */
export async function workspacesUploadFile(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['workspacesUploadFile'],
) {
	const { id, file } = Input.workspacesUploadFile.parse(input);
	const { bytes, filename, contentType } = await resolveFileInput(file, {
		maxBytes: MAX_FILE_BYTES,
	});
	const { files } = UploadGrants.parse(
		await send(ctx, workspacePath(id, '/files/upload'), {
			method: 'POST',
			body: {
				files: [{ name: filename, contentType, size: bytes.byteLength }],
				allowOverrides: false,
			},
			// unknown is necessary: a rejected promise is untyped. A stricter type is not practical.
		}).catch((error: unknown) => {
			if (error instanceof BrowserUseAPIError && error.status === 409) {
				throw new BrowserUseAPIError(
					'The workspace already has a file with this name. Upload it under another filename, or remove the old one with workspaces.deleteFile first.',
					error.status,
				);
			}
			throw error;
		}),
	);
	const grant = files[0];
	if (!grant) {
		throw new BrowserUseAPIError('Browser Use gave no upload link.');
	}
	await putFile(grant.uploadUrl, bytes, contentType);
	const result = Output.workspacesUploadFile.parse({
		id: grant.id,
		path: grant.path,
		size: bytes.byteLength,
	});
	await logDone(ctx, 'workspaces.uploadFile');
	return result;
}

export async function workspacesDownloadFile(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['workspacesDownloadFile'],
) {
	const { id, path } = Input.workspacesDownloadFile.parse(input);
	const linkEndsAt = Date.now() + WORKSPACE_LINK_MS;
	// The path is also a prefix of itself. Files are in path order, so an exact match is on the first page.
	const { files } = Output.workspacesListFiles.parse(
		await send(ctx, workspacePath(id, '/files'), {
			query: { prefix: path, includeUrls: true },
		}),
	);
	const result = Output.workspacesDownloadFile.parse(
		await fetchStored(
			files.find((file) => file.path === path),
			path,
			linkEndsAt,
		),
	);
	await logDone(ctx, 'workspaces.downloadFile');
	return result;
}

export async function workspacesDeleteFile(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['workspacesDeleteFile'],
) {
	const { id, path } = Input.workspacesDeleteFile.parse(input);
	await send(ctx, workspacePath(id, '/files'), {
		method: 'DELETE',
		query: { path },
	});
	const result = Output.workspacesDeleteFile.parse({ path, deleted: true });
	await logDone(ctx, 'workspaces.deleteFile');
	return result;
}
