import type { BrevoEndpoints } from '../index';
import { callBrevo, runBrevo } from './request';
import {
	BrevoEndpointInputSchemas as In,
	BrevoEndpointOutputSchemas as Out,
} from './types';

export const list: BrevoEndpoints['foldersList'] = async (ctx, input) =>
	callBrevo(ctx, Out.foldersList, {
		name: 'folders.list',
		path: 'contacts/folders',
		query: In.foldersList.parse(input),
	});

export const get: BrevoEndpoints['foldersGet'] = async (ctx, input) => {
	const { folderId } = In.foldersGet.parse(input);
	return callBrevo(ctx, Out.foldersGet, {
		name: 'folders.get',
		path: `contacts/folders/${folderId}`,
		log: { folderId },
	});
};

export const create: BrevoEndpoints['foldersCreate'] = async (ctx, input) =>
	callBrevo(ctx, Out.foldersCreate, {
		name: 'folders.create',
		path: 'contacts/folders',
		method: 'POST',
		body: In.foldersCreate.parse(input),
	});

export const update: BrevoEndpoints['foldersUpdate'] = async (ctx, input) => {
	const { folderId, ...body } = In.foldersUpdate.parse(input);
	return runBrevo(ctx, Out.foldersUpdate, {
		name: 'folders.update',
		path: `contacts/folders/${folderId}`,
		method: 'PUT',
		body,
		log: { folderId },
	});
};

export const deleteFolder: BrevoEndpoints['foldersDelete'] = async (
	ctx,
	input,
) => {
	const { folderId } = In.foldersDelete.parse(input);
	return runBrevo(ctx, Out.foldersDelete, {
		name: 'folders.delete',
		path: `contacts/folders/${folderId}`,
		method: 'DELETE',
		log: { folderId },
	});
};

export const listLists: BrevoEndpoints['foldersListLists'] = async (
	ctx,
	input,
) => {
	const { folderId, ...query } = In.foldersListLists.parse(input);
	return callBrevo(ctx, Out.foldersListLists, {
		name: 'folders.listLists',
		path: `contacts/folders/${folderId}/lists`,
		query,
		log: { folderId },
	});
};
