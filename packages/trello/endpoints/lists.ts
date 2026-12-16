import { logEventFromContext } from 'corsair/core';
import { makeTrelloRequest } from '../client';
import type { TrelloEndpoints } from '../index';
import type { TrelloEndpointOutputs } from './types';
import {
	TrelloEndpointInputSchemas,
	TrelloEndpointOutputSchemas,
} from './types';

/** True when a Trello `fields` value returns whole records, so storing them replaces nothing with less. */
const returnsAllFields = (fields: string | undefined) =>
	fields === undefined || fields === 'all';

export const get: TrelloEndpoints['listsGet'] = async (ctx, input) => {
	const result = await makeTrelloRequest<TrelloEndpointOutputs['listsGet']>(
		`lists/${input.listId}`,
		ctx.key,
		{
			method: 'GET',
			query: { fields: input.fields },
		},
	);

	if (result && ctx.db.lists) {
		try {
			await ctx.db.lists.upsertByEntityId(result.id, {
				...result,
			});
		} catch (error) {
			console.warn('Failed to save list to database:', error);
		}
	}

	await logEventFromContext(ctx, 'trello.lists.get', { ...input }, 'completed');
	return result;
};

export const list: TrelloEndpoints['listsList'] = async (ctx, rawInput) => {
	const input = TrelloEndpointInputSchemas.listsList.parse(rawInput);
	const response = await makeTrelloRequest<TrelloEndpointOutputs['listsList']>(
		`boards/${input.boardId}/lists`,
		ctx.key,
		{
			method: 'GET',
			query: {
				filter: input.filter,
				fields: input.fields,
				cards: input.cards,
				card_fields: input.cardFields,
			},
		},
	);

	const result = TrelloEndpointOutputSchemas.listsList.parse(response);

	// A projected list or card lacks the fields that weren't asked for, and an
	// upsert replaces the stored record, so only whole records are stored.
	if (result && ctx.db.lists && returnsAllFields(input.fields)) {
		try {
			for (const { cards: _cards, ...trelloList } of result) {
				if (trelloList.id) {
					await ctx.db.lists.upsertByEntityId(trelloList.id, {
						...trelloList,
					});
				}
			}
		} catch (error) {
			console.warn('Failed to save lists to database:', error);
		}
	}

	if (result && ctx.db.cards && returnsAllFields(input.cardFields)) {
		try {
			for (const trelloList of result) {
				for (const card of trelloList.cards ?? []) {
					if (card.id) {
						await ctx.db.cards.upsertByEntityId(card.id, {
							...card,
						});
					}
				}
			}
		} catch (error) {
			console.warn('Failed to save cards to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'trello.lists.list',
		{ ...input },
		'completed',
	);
	return result;
};

export const create: TrelloEndpoints['listsCreate'] = async (ctx, input) => {
	const result = await makeTrelloRequest<TrelloEndpointOutputs['listsCreate']>(
		'lists',
		ctx.key,
		{
			method: 'POST',
			body: { ...input },
		},
	);

	if (result && ctx.db.lists) {
		try {
			await ctx.db.lists.upsertByEntityId(result.id, {
				...result,
			});
		} catch (error) {
			console.warn('Failed to save list to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'trello.lists.create',
		{ ...input },
		'completed',
	);
	return result;
};

export const update: TrelloEndpoints['listsUpdate'] = async (ctx, input) => {
	const { listId, ...body } = input;

	const result = await makeTrelloRequest<TrelloEndpointOutputs['listsUpdate']>(
		`lists/${listId}`,
		ctx.key,
		{
			method: 'PUT',
			body: { ...body },
		},
	);

	if (result && ctx.db.lists) {
		try {
			await ctx.db.lists.upsertByEntityId(result.id, {
				...result,
			});
		} catch (error) {
			console.warn('Failed to update list in database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'trello.lists.update',
		{ listId },
		'completed',
	);
	return result;
};

export const archive: TrelloEndpoints['listsArchive'] = async (ctx, input) => {
	const result = await makeTrelloRequest<TrelloEndpointOutputs['listsArchive']>(
		`lists/${input.listId}/closed`,
		ctx.key,
		{
			method: 'PUT',
			body: { value: true },
		},
	);

	if (result && ctx.db.lists) {
		try {
			await ctx.db.lists.upsertByEntityId(result.id, {
				...result,
				closed: true,
			});
		} catch (error) {
			console.warn('Failed to update list in database after archive:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'trello.lists.archive',
		{ ...input },
		'completed',
	);
	return result;
};
