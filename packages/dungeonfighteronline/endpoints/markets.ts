import type { DungeonFighterOnlineEndpoints } from '..';
import {
	executeDungeonFighterOnlineGet,
	requireKoreanApiRegion,
} from './helpers';
import { DungeonFighterOnlineEndpointInputSchemas } from './types';

function serializePairs(
	values: Record<string, string | number | boolean | undefined> = {},
): string | undefined {
	const pairs = Object.entries(values)
		.filter(([, value]) => value !== undefined)
		.map(([key, value]) => key + ':' + value);
	return pairs.length ? pairs.join(',') : undefined;
}

export const searchAuction: DungeonFighterOnlineEndpoints['auctionSearch'] =
	async (ctx, input) => {
		requireKoreanApiRegion(ctx);
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.auctionSearch.parse(input);
		const filters: string[] = [];
		if (parsedInput.minLevel !== undefined)
			filters.push(`minLevel:${parsedInput.minLevel}`);
		if (parsedInput.maxLevel !== undefined)
			filters.push(`maxLevel:${parsedInput.maxLevel}`);
		if (parsedInput.rarity !== undefined)
			filters.push(`rarity:${parsedInput.rarity}`);
		if (parsedInput.reinforceTypeId !== undefined)
			filters.push(`reinforceTypeId:${parsedInput.reinforceTypeId}`);
		if (parsedInput.minReinforce !== undefined)
			filters.push(`minReinforce:${parsedInput.minReinforce}`);
		if (parsedInput.maxReinforce !== undefined)
			filters.push(`maxReinforce:${parsedInput.maxReinforce}`);
		if (parsedInput.minRefine !== undefined)
			filters.push(`minRefine:${parsedInput.minRefine}`);
		if (parsedInput.maxRefine !== undefined)
			filters.push(`maxRefine:${parsedInput.maxRefine}`);
		if (parsedInput.minFame !== undefined)
			filters.push(`minFame:${parsedInput.minFame}`);
		if (parsedInput.maxFame !== undefined)
			filters.push(`maxFame:${parsedInput.maxFame}`);
		return executeDungeonFighterOnlineGet(
			ctx,
			'auctionSearch',
			'dungeonfighteronline.auction.search',
			'/df/auction',
			{
				itemId: parsedInput.itemId,
				itemName: parsedInput.itemName,
				itemIds: parsedInput.itemIds?.join(','),
				wordType: parsedInput.wordType,
				wordShort: parsedInput.wordShort,
				limit: parsedInput.limit,
				sort: serializePairs(parsedInput.sort),
				q: filters.length > 0 ? filters.join(',') : undefined,
			},
		);
	};

export const getAuctionItem: DungeonFighterOnlineEndpoints['auctionGet'] =
	async (ctx, input) => {
		requireKoreanApiRegion(ctx);
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.auctionGet.parse(input);
		return executeDungeonFighterOnlineGet(
			ctx,
			'auctionGet',
			'dungeonfighteronline.auction.get',
			`/df/auction/${parsedInput.auctionNo}`,
		);
	};

export const searchAuctionSold: DungeonFighterOnlineEndpoints['auctionSoldSearch'] =
	async (ctx, input) => {
		requireKoreanApiRegion(ctx);
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.auctionSoldSearch.parse(input);
		return executeDungeonFighterOnlineGet(
			ctx,
			'auctionSoldSearch',
			'dungeonfighteronline.auction.soldSearch',
			'/df/auction-sold',
			{
				itemId: parsedInput.itemId,
				itemName: parsedInput.itemName,
				itemIds: parsedInput.itemIds?.join(','),
				wordType: parsedInput.wordType,
				wordShort: parsedInput.wordShort,
				limit: parsedInput.limit,
			},
		);
	};

export const searchAvatarMarket: DungeonFighterOnlineEndpoints['avatarMarketSearch'] =
	async (ctx, input) => {
		requireKoreanApiRegion(ctx);
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.avatarMarketSearch.parse(input);
		return executeDungeonFighterOnlineGet(
			ctx,
			'avatarMarketSearch',
			'dungeonfighteronline.avatarMarket.search',
			'/df/avatar-market/sale',
			{
				limit: parsedInput.limit,
				sort: serializePairs(parsedInput.sort),
				hashtag: parsedInput.hashtag,
				title: parsedInput.title,
				wordType: parsedInput.wordType,
				q: serializePairs({
					jobId: parsedInput.jobId,
					emblemCode: parsedInput.emblemCode,
					avatarSet: parsedInput.avatarSet,
					avatarRarity: parsedInput.avatarRarity,
					minPrice: parsedInput.minPrice,
					maxPrice: parsedInput.maxPrice,
					minAvatarCount: parsedInput.minAvatarCount,
					maxAvatarCount: parsedInput.maxAvatarCount,
				}),
			},
		);
	};

export const getAvatarMarketListing: DungeonFighterOnlineEndpoints['avatarMarketGet'] =
	async (ctx, input) => {
		requireKoreanApiRegion(ctx);
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.avatarMarketGet.parse(input);
		return executeDungeonFighterOnlineGet(
			ctx,
			'avatarMarketGet',
			'dungeonfighteronline.avatarMarket.get',
			`/df/avatar-market/sale/${parsedInput.goodsNo}`,
		);
	};

export const searchAvatarMarketSold: DungeonFighterOnlineEndpoints['avatarMarketSoldSearch'] =
	async (ctx, input) => {
		requireKoreanApiRegion(ctx);
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.avatarMarketSoldSearch.parse(
				input,
			);
		return executeDungeonFighterOnlineGet(
			ctx,
			'avatarMarketSoldSearch',
			'dungeonfighteronline.avatarMarket.soldSearch',
			'/df/avatar-market/sold',
			{
				limit: parsedInput.limit,
				sort: serializePairs(parsedInput.sort),
				hashtag: parsedInput.hashtag,
				title: parsedInput.title,
				wordType: parsedInput.wordType,
				q: serializePairs({
					jobId: parsedInput.jobId,
					emblemCode: parsedInput.emblemCode,
					avatarSet: parsedInput.avatarSet,
					avatarRarity: parsedInput.avatarRarity,
					minPrice: parsedInput.minPrice,
					maxPrice: parsedInput.maxPrice,
					minAvatarCount: parsedInput.minAvatarCount,
					maxAvatarCount: parsedInput.maxAvatarCount,
				}),
			},
		);
	};

export const getAvatarMarketSoldListing: DungeonFighterOnlineEndpoints['avatarMarketGetSold'] =
	async (ctx, input) => {
		requireKoreanApiRegion(ctx);
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.avatarMarketGetSold.parse(input);
		return executeDungeonFighterOnlineGet(
			ctx,
			'avatarMarketGetSold',
			'dungeonfighteronline.avatarMarket.getSold',
			`/df/avatar-market/sold/${parsedInput.goodsNo}`,
		);
	};

export const getAvatarMarketHashtags: DungeonFighterOnlineEndpoints['avatarMarketHashtags'] =
	async (ctx, input) => {
		requireKoreanApiRegion(ctx);
		const parsedInput =
			DungeonFighterOnlineEndpointInputSchemas.avatarMarketHashtags.parse(
				input,
			);
		return executeDungeonFighterOnlineGet(
			ctx,
			'avatarMarketHashtags',
			'dungeonfighteronline.avatarMarket.hashtags',
			'/df/avatar-market/hashtag',
			{ hashtagType: parsedInput.hashtagType },
		);
	};
