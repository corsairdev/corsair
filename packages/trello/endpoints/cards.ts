import { logEventFromContext } from 'corsair/core';
import { makeTrelloRequest } from '../client';
import type { TrelloEndpoints } from '../index';
import type { TrelloEndpointOutputs } from './types';
import {
	TrelloEndpointInputSchemas,
	TrelloEndpointOutputSchemas,
} from './types';

export const get: TrelloEndpoints['cardsGet'] = async (ctx, input) => {
	const result = await makeTrelloRequest<TrelloEndpointOutputs['cardsGet']>(
		`cards/${input.cardId}`,
		ctx.key,
		{
			method: 'GET',
			query: { fields: input.fields },
		},
	);

	if (result && ctx.db.cards) {
		try {
			await ctx.db.cards.upsertByEntityId(result.id, {
				...result,
			});
		} catch (error) {
			console.warn('Failed to save card to database:', error);
		}
	}

	await logEventFromContext(ctx, 'trello.cards.get', { ...input }, 'completed');
	return result;
};

export const list: TrelloEndpoints['cardsList'] = async (ctx, input) => {
	const result = await makeTrelloRequest<TrelloEndpointOutputs['cardsList']>(
		`lists/${input.listId}/cards`,
		ctx.key,
		{
			method: 'GET',
			query: {
				filter: input.filter,
				fields: input.fields,
				limit: input.limit,
				before: input.before,
				since: input.since,
			},
		},
	);

	if (result && ctx.db.cards) {
		try {
			for (const card of result) {
				if (card.id) {
					await ctx.db.cards.upsertByEntityId(card.id, {
						...card,
					});
				}
			}
		} catch (error) {
			console.warn('Failed to save cards to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'trello.cards.list',
		{ ...input },
		'completed',
	);
	return result;
};

export const listOnBoard: TrelloEndpoints['cardsListOnBoard'] = async (
	ctx,
	rawInput,
) => {
	const input = TrelloEndpointInputSchemas.cardsListOnBoard.parse(rawInput);
	const response = await makeTrelloRequest<
		TrelloEndpointOutputs['cardsListOnBoard']
	>(`boards/${encodeURIComponent(input.boardId)}/cards`, ctx.key, {
		method: 'GET',
		query: {
			filter: input.filter,
			fields: input.fields,
			limit: input.limit,
			before: input.before,
			since: input.since,
		},
	});
	const result = TrelloEndpointOutputSchemas.cardsListOnBoard.parse(response);

	// Cards read with a `fields` projection lack the other fields, and an upsert
	// replaces the stored card, so only whole cards are stored.
	const wholeCards = input.fields === undefined || input.fields === 'all';
	if (result && ctx.db.cards && wholeCards) {
		try {
			for (const card of result) {
				if (card.id) {
					await ctx.db.cards.upsertByEntityId(card.id, {
						...card,
					});
				}
			}
		} catch (error) {
			console.warn('Failed to save cards to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'trello.cards.listOnBoard',
		{ ...input },
		'completed',
	);
	return result;
};

export const create: TrelloEndpoints['cardsCreate'] = async (ctx, input) => {
	const result = await makeTrelloRequest<TrelloEndpointOutputs['cardsCreate']>(
		'cards',
		ctx.key,
		{
			method: 'POST',
			body: { ...input },
		},
	);

	if (result && ctx.db.cards) {
		try {
			await ctx.db.cards.upsertByEntityId(result.id, {
				...result,
			});
		} catch (error) {
			console.warn('Failed to save card to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'trello.cards.create',
		{ ...input },
		'completed',
	);
	return result;
};

export const update: TrelloEndpoints['cardsUpdate'] = async (ctx, input) => {
	const { cardId, ...body } = input;

	const result = await makeTrelloRequest<TrelloEndpointOutputs['cardsUpdate']>(
		`cards/${cardId}`,
		ctx.key,
		{
			method: 'PUT',
			body: { ...body },
		},
	);

	if (result && ctx.db.cards) {
		try {
			await ctx.db.cards.upsertByEntityId(result.id, {
				...result,
			});
		} catch (error) {
			console.warn('Failed to update card in database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'trello.cards.update',
		{ cardId },
		'completed',
	);
	return result;
};

export const del: TrelloEndpoints['cardsDelete'] = async (ctx, input) => {
	const result = await makeTrelloRequest<TrelloEndpointOutputs['cardsDelete']>(
		`cards/${input.cardId}`,
		ctx.key,
		{
			method: 'DELETE',
		},
	);

	if (ctx.db.cards) {
		try {
			await ctx.db.cards.deleteByEntityId(input.cardId);
		} catch (error) {
			console.warn('Failed to delete from database after deletion:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'trello.cards.delete',
		{ ...input },
		'completed',
	);
	return result;
};

export const move: TrelloEndpoints['cardsMove'] = async (ctx, input) => {
	const { cardId, ...body } = input;

	const result = await makeTrelloRequest<TrelloEndpointOutputs['cardsMove']>(
		`cards/${cardId}`,
		ctx.key,
		{
			method: 'PUT',
			body: { ...body },
		},
	);

	if (result && ctx.db.cards) {
		try {
			await ctx.db.cards.upsertByEntityId(result.id, {
				...result,
			});
		} catch (error) {
			console.warn('Failed to update card in database after move:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'trello.cards.move',
		{ cardId, idList: input.idList },
		'completed',
	);
	return result;
};
