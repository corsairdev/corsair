import { logEventFromContext } from 'corsair/core';
import type { OnePasswordEndpoints } from '..';
import { makeOnePasswordRequest } from '../client';
import {
	getServiceAccountClient,
	mergeUpdate,
	toConnectItem,
	toConnectItemOverview,
	toSdkCreateParams,
} from '../sdk-client';
import type { OnePasswordEndpointOutputs } from './types';

export const list: OnePasswordEndpoints['itemsList'] = async (ctx, input) => {
	let response: OnePasswordEndpointOutputs['itemsList'];
	if (ctx.options.connectUrl) {
		response = await makeOnePasswordRequest<
			OnePasswordEndpointOutputs['itemsList']
		>(ctx.options.connectUrl, `v1/vaults/${input.vaultId}/items`, ctx.key, {
			method: 'GET',
			query: {
				limit: input.limit,
				offset: input.offset,
			},
		});
	} else {
		const client = await getServiceAccountClient(ctx.key);
		// The SDK returns the whole vault; paging is applied here.
		const all = (await client.items.list(input.vaultId)).map(
			toConnectItemOverview,
		);
		const start = input.offset ?? 0;
		response =
			input.limit !== undefined
				? all.slice(start, start + input.limit)
				: all.slice(start);
	}

	await logEventFromContext(ctx, 'onepassword.items.list', input, 'completed');
	return response;
};

export const get: OnePasswordEndpoints['itemsGet'] = async (ctx, input) => {
	let response: OnePasswordEndpointOutputs['itemsGet'];
	if (ctx.options.connectUrl) {
		response = await makeOnePasswordRequest<
			OnePasswordEndpointOutputs['itemsGet']
		>(
			ctx.options.connectUrl,
			`v1/vaults/${input.vaultId}/items/${input.id}`,
			ctx.key,
			{ method: 'GET' },
		);
	} else {
		const client = await getServiceAccountClient(ctx.key);
		response = toConnectItem(await client.items.get(input.vaultId, input.id));
	}

	await logEventFromContext(ctx, 'onepassword.items.get', input, 'completed');
	return response;
};

export const create: OnePasswordEndpoints['itemsCreate'] = async (
	ctx,
	input,
) => {
	let response: OnePasswordEndpointOutputs['itemsCreate'];
	if (ctx.options.connectUrl) {
		const body = {
			title: input.title,
			category: input.category,
			vault: { id: input.vaultId },
			urls: input.urls,
			fields: input.fields,
		};
		response = await makeOnePasswordRequest<
			OnePasswordEndpointOutputs['itemsCreate']
		>(ctx.options.connectUrl, `v1/vaults/${input.vaultId}/items`, ctx.key, {
			method: 'POST',
			body,
		});
	} else {
		const client = await getServiceAccountClient(ctx.key);
		response = toConnectItem(
			await client.items.create(toSdkCreateParams(input)),
		);
	}

	await logEventFromContext(
		ctx,
		'onepassword.items.create',
		{ vaultId: input.vaultId, title: input.title, category: input.category },
		'completed',
	);
	return response;
};

export const update: OnePasswordEndpoints['itemsUpdate'] = async (
	ctx,
	input,
) => {
	let response: OnePasswordEndpointOutputs['itemsUpdate'];
	if (ctx.options.connectUrl) {
		const body = {
			id: input.id,
			vault: { id: input.vaultId },
			title: input.title,
			category: input.category,
			urls: input.urls,
			fields: input.fields,
		};
		response = await makeOnePasswordRequest<
			OnePasswordEndpointOutputs['itemsUpdate']
		>(
			ctx.options.connectUrl,
			`v1/vaults/${input.vaultId}/items/${input.id}`,
			ctx.key,
			{
				method: 'PUT',
				body,
			},
		);
	} else {
		const client = await getServiceAccountClient(ctx.key);
		const existing = await client.items.get(input.vaultId, input.id);
		response = toConnectItem(
			await client.items.put(mergeUpdate(existing, input)),
		);
	}

	await logEventFromContext(
		ctx,
		'onepassword.items.update',
		{ vaultId: input.vaultId, id: input.id },
		'completed',
	);
	return response;
};

export const deleteItem: OnePasswordEndpoints['itemsDelete'] = async (
	ctx,
	input,
) => {
	if (ctx.options.connectUrl) {
		await makeOnePasswordRequest<void>(
			ctx.options.connectUrl,
			`v1/vaults/${input.vaultId}/items/${input.id}`,
			ctx.key,
			{ method: 'DELETE' },
		);
	} else {
		const client = await getServiceAccountClient(ctx.key);
		await client.items.delete(input.vaultId, input.id);
	}

	await logEventFromContext(
		ctx,
		'onepassword.items.delete',
		input,
		'completed',
	);
	return { success: true };
};
