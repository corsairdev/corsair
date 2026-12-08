import {
	DungeonFighterOnlineEndpointInputSchemas,
	DungeonFighterOnlineEndpointOutputSchemas,
	DungeonFighterOnlineResponseSchema,
} from './endpoints/types';
import {
	dungeonfighteronline,
	dungeonfighteronlineEndpointSchemas,
} from './index';
import { DungeonFighterOnlineSchema } from './schema';

describe('Dungeon Fighter Online schemas', () => {
	it('uses an empty persistence schema for this read-only API', () => {
		expect(DungeonFighterOnlineSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
		expect(DungeonFighterOnlineSchema.entities).toEqual({});
	});

	it('keeps endpoint input, output, schema registry, and endpoint registry aligned', () => {
		const inputKeys = Object.keys(
			DungeonFighterOnlineEndpointInputSchemas,
		).sort();
		expect(
			Object.keys(DungeonFighterOnlineEndpointOutputSchemas).sort(),
		).toEqual(inputKeys);
		expect(Object.keys(dungeonfighteronlineEndpointSchemas)).toHaveLength(36);
		expect(dungeonfighteronlineEndpointSchemas['servers.get']).toBeDefined();
		expect(dungeonfighteronlineEndpointSchemas['skills.multi']).toBeDefined();
		expect(dungeonfighteronline({}).webhooks).toEqual({});
	});

	it('rejects undocumented request properties and empty required values', () => {
		expect(
			DungeonFighterOnlineEndpointInputSchemas.serversGet.safeParse({}).success,
		).toBe(true);
		expect(
			DungeonFighterOnlineEndpointInputSchemas.serversGet.safeParse({
				callback: 'not-a-documented-field',
			}).success,
		).toBe(false);
		expect(
			DungeonFighterOnlineEndpointInputSchemas.charactersGet.safeParse({
				serverId: '',
				characterId: 'character-id',
			}).success,
		).toBe(false);
	});

	it('applies character search bounds and the jobGrowId dependency', () => {
		const search = DungeonFighterOnlineEndpointInputSchemas.charactersSearch;
		expect(
			search.safeParse({
				serverId: 'cain',
				characterName: 'Slayer',
				limit: 200,
			}).success,
		).toBe(true);
		expect(
			search.safeParse({
				serverId: 'cain',
				characterName: 'Slay',
				wordType: 'full',
			}).success,
		).toBe(true);
		expect(
			search.safeParse({
				serverId: 'cain',
				characterName: 'a',
				wordType: 'full',
			}).success,
		).toBe(false);
		expect(
			search.safeParse({
				serverId: 'cain',
				characterName: 'Slayer',
				limit: 201,
			}).success,
		).toBe(false);
		expect(
			search.safeParse({
				serverId: 'cain',
				characterName: 'Slayer',
				jobGrowId: 'advancement-id',
			}).success,
		).toBe(false);
	});

	it('applies fame range and result-count limits', () => {
		const fame = DungeonFighterOnlineEndpointInputSchemas.charactersFame;
		expect(
			fame.safeParse({ serverId: 'all', minFame: 40_000, maxFame: 50_000 })
				.success,
		).toBe(true);
		expect(
			fame.safeParse({ serverId: 'all', minFame: 39_999, maxFame: 50_000 })
				.success,
		).toBe(true);
		expect(
			fame.safeParse({ serverId: 'all', minFame: 50_001, maxFame: 50_000 })
				.success,
		).toBe(false);
		expect(fame.safeParse({ serverId: 'all', limit: 201 }).success).toBe(false);
	});

	it('requires an item-name or hashtag search and validates filters', () => {
		const search = DungeonFighterOnlineEndpointInputSchemas.itemsSearch;
		expect(
			search.safeParse({ itemName: 'Blue Beryl Armor', limit: 30 }).success,
		).toBe(true);
		expect(
			search.safeParse({ hashtag: 'custom-option', wordType: 'full' }).success,
		).toBe(true);
		expect(search.safeParse({}).success).toBe(false);
		expect(
			search.safeParse({ itemName: 'Armor', minLevel: 110, maxLevel: 105 })
				.success,
		).toBe(false);
		expect(search.safeParse({ itemName: 'Armor', limit: 31 }).success).toBe(
			false,
		);
	});

	it('enforces the documented multi-item and multi-skill maximums', () => {
		const items = DungeonFighterOnlineEndpointInputSchemas.itemsMulti;
		const skills = DungeonFighterOnlineEndpointInputSchemas.skillsMulti;
		expect(
			items.safeParse({
				itemIds: Array.from({ length: 15 }, (_, i) => `item-${i}`),
			}).success,
		).toBe(true);
		expect(
			items.safeParse({
				itemIds: Array.from({ length: 16 }, (_, i) => `item-${i}`),
			}).success,
		).toBe(false);
		expect(
			skills.safeParse({ jobId: 'job-id', skillIds: ['skill-a', 'skill-b'] })
				.success,
		).toBe(true);
		expect(
			skills.safeParse({
				jobId: 'job-id',
				skillIds: Array.from({ length: 11 }, (_, i) => `skill-${i}`),
			}).success,
		).toBe(false);
	});

	it('requires paired timeline dates within the documented 90-day range', () => {
		const timeline =
			DungeonFighterOnlineEndpointInputSchemas.charactersTimeline;
		const base = { serverId: 'cain', characterId: 'character-id' };
		expect(
			timeline.safeParse({
				...base,
				startDate: '2025-01-01 12:00:50',
				endDate: '2025-01-01 12:00:10',
			}).success,
		).toBe(true);
		expect(
			timeline.safeParse({
				...base,
				startDate: '2025-01-01 00:00',
				endDate: '2025-03-31 00:00',
			}).success,
		).toBe(true);
		expect(
			timeline.safeParse({ ...base, startDate: '2025-01-01 00:00' }).success,
		).toBe(false);
		expect(
			timeline.safeParse({
				...base,
				startDate: '2025-01-01 00:00',
				endDate: '2025-04-02 00:00',
			}).success,
		).toBe(false);
		expect(
			timeline.safeParse({
				...base,
				startDate: '2025-02-01 00:00',
				endDate: '2025-01-01 00:00',
			}).success,
		).toBe(false);
		expect(
			timeline.safeParse({
				...base,
				startDate: '2025-02-30 00:00',
				endDate: '2025-03-01 00:00',
			}).success,
		).toBe(false);
	});

	it('validates auction identifiers, list bounds, query limits, and sort enums', () => {
		const auction = DungeonFighterOnlineEndpointInputSchemas.auctionSearch;
		expect(
			auction.safeParse({
				itemName: 'Azure Beryl Armor',
				limit: 400,
				sort: { unitPrice: 'asc' },
			}).success,
		).toBe(true);
		expect(auction.safeParse({}).success).toBe(false);
		expect(
			auction.safeParse({
				itemIds: Array.from({ length: 10 }, (_, i) => `item-${i}`),
			}).success,
		).toBe(true);
		expect(
			auction.safeParse({
				itemIds: Array.from({ length: 11 }, (_, i) => `item-${i}`),
			}).success,
		).toBe(false);
		expect(auction.safeParse({ itemId: 'item-id', limit: 401 }).success).toBe(
			false,
		);
		expect(
			auction.safeParse({ itemId: 'item-id', sort: { unitPrice: 'sideways' } })
				.success,
		).toBe(false);
		expect(
			auction.safeParse({ itemId: 'item-id', minLevel: 110, maxLevel: 100 })
				.success,
		).toBe(false);
	});

	it('validates sold-auction and avatar-market bounds and hashtag types', () => {
		const auctionSold =
			DungeonFighterOnlineEndpointInputSchemas.auctionSoldSearch;
		const avatarMarket =
			DungeonFighterOnlineEndpointInputSchemas.avatarMarketSearch;
		const hashtags =
			DungeonFighterOnlineEndpointInputSchemas.avatarMarketHashtags;
		expect(
			auctionSold.safeParse({ itemId: 'item-id', limit: 100 }).success,
		).toBe(true);
		expect(
			auctionSold.safeParse({ itemId: 'item-id', limit: 101 }).success,
		).toBe(false);
		expect(
			avatarMarket.safeParse({ limit: 50, minPrice: 1, maxPrice: 100 }).success,
		).toBe(true);
		expect(avatarMarket.safeParse({ limit: 51 }).success).toBe(false);
		expect(
			avatarMarket.safeParse({ minPrice: 100, maxPrice: 10 }).success,
		).toBe(false);
		expect(hashtags.safeParse({ hashtagType: 'category' }).success).toBe(true);
		expect(hashtags.safeParse({ hashtagType: 'unsupported' }).success).toBe(
			false,
		);
	});

	it('validates item acquisition and multiple set-item bounds', () => {
		const itemObtain = DungeonFighterOnlineEndpointInputSchemas.itemsObtain;
		const setIds = DungeonFighterOnlineEndpointInputSchemas.setsMulti;
		expect(itemObtain.safeParse({ itemId: 'item-id' }).success).toBe(true);
		expect(
			setIds.safeParse({
				setItemIds: Array.from({ length: 15 }, (_, i) => `set-${i}`),
			}).success,
		).toBe(true);
		expect(
			setIds.safeParse({
				setItemIds: Array.from({ length: 16 }, (_, i) => `set-${i}`),
			}).success,
		).toBe(false);
	});

	it('validates provider responses as objects and preserves response fields', () => {
		const response = { rows: [{ id: 'public-id' }], futureField: true };
		expect(DungeonFighterOnlineResponseSchema.parse(response)).toEqual(
			response,
		);
		expect(DungeonFighterOnlineResponseSchema.safeParse([]).success).toBe(
			false,
		);
		expect(DungeonFighterOnlineResponseSchema.safeParse(null).success).toBe(
			false,
		);
	});
});
