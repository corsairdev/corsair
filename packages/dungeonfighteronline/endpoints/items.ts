import type { DungeonFighterOnlineEndpoints } from '..';
import {
	executeDungeonFighterOnlineGet,
	requireKoreanApiRegion,
} from './helpers';
import { DungeonFighterOnlineEndpointInputSchemas } from './types';

export const searchItems: DungeonFighterOnlineEndpoints['itemsSearch'] = async (
	ctx,
	input,
) => {
	const parsedInput =
		DungeonFighterOnlineEndpointInputSchemas.itemsSearch.parse(input);
	const filters: string[] = [];
	if (parsedInput.minLevel !== undefined)
		filters.push(`minLevel:${parsedInput.minLevel}`);
	if (parsedInput.maxLevel !== undefined)
		filters.push(`maxLevel:${parsedInput.maxLevel}`);
	if (parsedInput.rarity !== undefined)
		filters.push(`rarity:${parsedInput.rarity}`);
	return executeDungeonFighterOnlineGet(
		ctx,
		'itemsSearch',
		'dungeonfighteronline.items.search',
		'/df/items',
		{
			itemName: parsedInput.itemName,
			wordType: parsedInput.wordType,
			hashtag: parsedInput.hashtag,
			q: filters.length > 0 ? filters.join(',') : undefined,
			limit: parsedInput.limit,
		},
	);
};

export const getItem: DungeonFighterOnlineEndpoints['itemsGet'] = async (
	ctx,
	input,
) => {
	const parsedInput =
		DungeonFighterOnlineEndpointInputSchemas.itemsGet.parse(input);
	return executeDungeonFighterOnlineGet(
		ctx,
		'itemsGet',
		'dungeonfighteronline.items.get',
		`/df/items/${encodeURIComponent(parsedInput.itemId)}`,
	);
};

export const getItemShop: DungeonFighterOnlineEndpoints['itemsShop'] = async (
	ctx,
	input,
) => {
	const parsedInput =
		DungeonFighterOnlineEndpointInputSchemas.itemsShop.parse(input);
	return executeDungeonFighterOnlineGet(
		ctx,
		'itemsShop',
		'dungeonfighteronline.items.shop',
		`/df/items/${encodeURIComponent(parsedInput.itemId)}/shop`,
	);
};

export const getItemObtainInfo: DungeonFighterOnlineEndpoints['itemsObtain'] =
	async (ctx, input) => {
		requireKoreanApiRegion(ctx);
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.itemsObtain.parse(input);
		return executeDungeonFighterOnlineGet(
			ctx,
			'itemsObtain',
			'dungeonfighteronline.items.obtain',
			`/df/items/${encodeURIComponent(parsedInput.itemId)}/obtain`,
		);
	};

export const getMultipleItems: DungeonFighterOnlineEndpoints['itemsMulti'] =
	async (ctx, input) => {
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.itemsMulti.parse(input);
		return executeDungeonFighterOnlineGet(
			ctx,
			'itemsMulti',
			'dungeonfighteronline.items.multi',
			'/df/multi/items',
			{ itemIds: parsedInput.itemIds.join(',') },
		);
	};

export const getItemHashtags: DungeonFighterOnlineEndpoints['itemsHashtags'] =
	async (ctx, input) => {
		DungeonFighterOnlineEndpointInputSchemas.itemsHashtags.parse(input);
		return executeDungeonFighterOnlineGet(
			ctx,
			'itemsHashtags',
			'dungeonfighteronline.items.hashtags',
			'/df/item-hashtag',
		);
	};
