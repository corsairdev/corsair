import type { BrevoEndpoints } from '../index';
import { cacheContacts } from './contact-cache';
import { callBrevo, runBrevo } from './request';
import {
	BrevoEndpointInputSchemas as In,
	BrevoEndpointOutputSchemas as Out,
} from './types';

export const list: BrevoEndpoints['listsList'] = async (ctx, input) =>
	callBrevo(ctx, Out.listsList, {
		name: 'lists.list',
		path: 'contacts/lists',
		query: In.listsList.parse(input),
	});

export const get: BrevoEndpoints['listsGet'] = async (ctx, input) => {
	const { listId, ...query } = In.listsGet.parse(input);
	return callBrevo(ctx, Out.listsGet, {
		name: 'lists.get',
		path: `contacts/lists/${listId}`,
		query,
		log: { listId },
	});
};

export const create: BrevoEndpoints['listsCreate'] = async (ctx, input) => {
	const body = In.listsCreate.parse(input);
	return callBrevo(ctx, Out.listsCreate, {
		name: 'lists.create',
		path: 'contacts/lists',
		method: 'POST',
		body,
		log: { folderId: body.folderId },
	});
};

export const update: BrevoEndpoints['listsUpdate'] = async (ctx, input) => {
	const { listId, ...body } = In.listsUpdate.parse(input);
	return runBrevo(ctx, Out.listsUpdate, {
		name: 'lists.update',
		path: `contacts/lists/${listId}`,
		method: 'PUT',
		body,
		log: { listId },
	});
};

export const deleteList: BrevoEndpoints['listsDelete'] = async (ctx, input) => {
	const { listId } = In.listsDelete.parse(input);
	return runBrevo(ctx, Out.listsDelete, {
		name: 'lists.delete',
		path: `contacts/lists/${listId}`,
		method: 'DELETE',
		log: { listId },
	});
};

export const listContacts: BrevoEndpoints['listsListContacts'] = async (
	ctx,
	input,
) => {
	const { listId, ...query } = In.listsListContacts.parse(input);
	const response = await callBrevo(ctx, Out.listsListContacts, {
		name: 'lists.listContacts',
		path: `contacts/lists/${listId}/contacts`,
		query,
		log: { listId },
	});
	await cacheContacts(ctx, response.contacts);
	return response;
};

export const addContacts: BrevoEndpoints['listsAddContacts'] = async (
	ctx,
	input,
) => {
	const { listId, ...body } = In.listsAddContacts.parse(input);
	return callBrevo(ctx, Out.listsAddContacts, {
		name: 'lists.addContacts',
		path: `contacts/lists/${listId}/contacts/add`,
		method: 'POST',
		body,
		log: { listId },
	});
};

export const removeContacts: BrevoEndpoints['listsRemoveContacts'] = async (
	ctx,
	input,
) => {
	const { listId, ...body } = In.listsRemoveContacts.parse(input);
	return callBrevo(ctx, Out.listsRemoveContacts, {
		name: 'lists.removeContacts',
		path: `contacts/lists/${listId}/contacts/remove`,
		method: 'POST',
		body,
		log: { listId },
	});
};
