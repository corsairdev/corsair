import type { DungeonFighterOnlineEndpoints } from '..';
import {
	executeDungeonFighterOnlineGet,
	requireKoreanApiRegion,
} from './helpers';
import { DungeonFighterOnlineEndpointInputSchemas } from './types';

export const searchSets: DungeonFighterOnlineEndpoints['setsSearch'] = async (
	ctx,
	input,
) => {
	const parsedInput =
		DungeonFighterOnlineEndpointInputSchemas.setsSearch.parse(input);
	return executeDungeonFighterOnlineGet(
		ctx,
		'setsSearch',
		'dungeonfighteronline.sets.search',
		'/df/setitems',
		{
			setItemName: parsedInput.setItemName,
			limit: parsedInput.limit,
			wordType: parsedInput.wordType,
		},
	);
};

export const getSet: DungeonFighterOnlineEndpoints['setsGet'] = async (
	ctx,
	input,
) => {
	const parsedInput =
		DungeonFighterOnlineEndpointInputSchemas.setsGet.parse(input);
	return executeDungeonFighterOnlineGet(
		ctx,
		'setsGet',
		'dungeonfighteronline.sets.get',
		`/df/setitems/${encodeURIComponent(parsedInput.setItemId)}`,
	);
};

export const getMultipleSets: DungeonFighterOnlineEndpoints['setsMulti'] =
	async (ctx, input) => {
		requireKoreanApiRegion(ctx);
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.setsMulti.parse(input);
		return executeDungeonFighterOnlineGet(
			ctx,
			'setsMulti',
			'dungeonfighteronline.sets.multi',
			'/df/multi/setitems',
			{ setItemIds: parsedInput.setItemIds.join(',') },
			'https://api.neople.co.kr',
		);
	};
