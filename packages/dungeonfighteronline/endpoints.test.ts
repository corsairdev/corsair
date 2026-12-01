import { logEventFromContext } from 'corsair/core';
import * as client from './client';
import { DUNGEON_FIGHTER_ONLINE_API_BASE } from './client';
import {
	Auction,
	AvatarMarket,
	Characters,
	Items,
	Jobs,
	Servers,
	Sets,
	Skills,
} from './endpoints';
import type { DungeonFighterOnlineResponse } from './endpoints/types';
import type { DungeonFighterOnlineContext } from './index';

jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return { ...actual, logEventFromContext: jest.fn() };
});

jest.mock('./client', () => {
	const actual = jest.requireActual('./client');
	return { ...actual, makeDungeonFighterOnlineRequest: jest.fn() };
});

const mockedRequest = jest.mocked(client.makeDungeonFighterOnlineRequest);
const mockedLogEvent = jest.mocked(logEventFromContext);
type EndpointContext = Parameters<typeof Servers.get>[0];

function buildContext(): EndpointContext {
	const ctx: DungeonFighterOnlineContext = {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: 'test-neople-key',
		options: {},
		keys: {
			get_dek: () => Promise.resolve('test-dek'),
			issue_new_dek: () => Promise.resolve('test-dek'),
			get_api_key: () => Promise.resolve('test-neople-key'),
			set_api_key: () => Promise.resolve(),
			get_webhook_signature: () => Promise.resolve(null),
			set_webhook_signature: () => Promise.resolve(),
		},
		db: {},
	};
	return ctx;
}

const ctx = buildContext();
const koreaCtx: EndpointContext = { ...ctx, options: { region: 'korea' } };

type EndpointScenario = {
	name: string;
	call: () => Promise<DungeonFighterOnlineResponse>;
	path: string;
	query?: Record<string, string | number | boolean | undefined>;
	baseUrl?: string;
};

const scenarios: EndpointScenario[] = [
	{
		name: 'servers.get',
		call: () => Servers.get(ctx, {}),
		path: '/df/servers',
	},
	{
		name: 'characters.search',
		call: () =>
			Characters.search(ctx, {
				serverId: 'cain',
				characterName: 'Slayer',
				limit: 20,
			}),
		path: '/df/servers/cain/characters',
		query: { characterName: 'Slayer', limit: 20 },
	},
	{
		name: 'characters.get',
		call: () =>
			Characters.get(ctx, { serverId: 'cain', characterId: 'id/one' }),
		path: '/df/servers/cain/characters/id%2Fone',
	},
	{
		name: 'characters.timeline',
		call: () =>
			Characters.timeline(koreaCtx, {
				serverId: 'cain',
				characterId: 'char-id',
				startDate: '2025-01-01 00:00',
				endDate: '2025-01-02 00:00',
				limit: 100,
				code: '101,201',
			}),
		path: '/df/servers/cain/characters/char-id/timeline',
		query: {
			startDate: '2025-01-01 00:00',
			endDate: '2025-01-02 00:00',
			limit: 100,
			code: '101,201',
		},
		baseUrl: 'https://api.neople.co.kr',
	},
	{
		name: 'characters.status',
		call: () =>
			Characters.status(ctx, { serverId: 'cain', characterId: 'char-id' }),
		path: '/df/servers/cain/characters/char-id/status',
	},
	{
		name: 'characters.equipment',
		call: () =>
			Characters.equipment(ctx, { serverId: 'cain', characterId: 'char-id' }),
		path: '/df/servers/cain/characters/char-id/equip/equipment',
	},
	{
		name: 'characters.avatar',
		call: () =>
			Characters.avatar(ctx, { serverId: 'cain', characterId: 'char-id' }),
		path: '/df/servers/cain/characters/char-id/equip/avatar',
	},
	{
		name: 'characters.creature',
		call: () =>
			Characters.creature(ctx, { serverId: 'cain', characterId: 'char-id' }),
		path: '/df/servers/cain/characters/char-id/equip/creature',
	},
	{
		name: 'characters.oath',
		call: () =>
			Characters.oath(ctx, { serverId: 'cain', characterId: 'char-id' }),
		path: '/df/servers/cain/characters/char-id/equip/oath',
	},
	{
		name: 'characters.mistAssimilation',
		call: () =>
			Characters.mistAssimilation(ctx, {
				serverId: 'cain',
				characterId: 'char-id',
			}),
		path: '/df/servers/cain/characters/char-id/equip/mist-assimilation',
	},
	{
		name: 'characters.skillStyle',
		call: () =>
			Characters.skillStyle(ctx, { serverId: 'cain', characterId: 'char-id' }),
		path: '/df/servers/cain/characters/char-id/skill/style',
	},
	{
		name: 'characters.buffEquipment',
		call: () =>
			Characters.buffEquipment(ctx, {
				serverId: 'cain',
				characterId: 'char-id',
			}),
		path: '/df/servers/cain/characters/char-id/skill/buff/equip/equipment',
	},
	{
		name: 'characters.buffAvatar',
		call: () =>
			Characters.buffAvatar(ctx, { serverId: 'cain', characterId: 'char-id' }),
		path: '/df/servers/cain/characters/char-id/skill/buff/equip/avatar',
	},
	{
		name: 'characters.buffCreature',
		call: () =>
			Characters.buffCreature(ctx, {
				serverId: 'cain',
				characterId: 'char-id',
			}),
		path: '/df/servers/cain/characters/char-id/skill/buff/equip/creature',
	},
	{
		name: 'characters.fame',
		call: () =>
			Characters.fame(ctx, {
				serverId: 'all',
				minFame: 40_000,
				maxFame: 50_000,
				limit: 100,
			}),
		path: '/df/servers/all/characters-fame',
		query: { minFame: 40_000, maxFame: 50_000, limit: 100 },
	},
	{
		name: 'items.search',
		call: () =>
			Items.search(ctx, {
				itemName: 'Blue Beryl Armor',
				minLevel: 100,
				maxLevel: 110,
				rarity: 'Epic',
				limit: 30,
			}),
		path: '/df/items',
		query: {
			itemName: 'Blue Beryl Armor',
			q: 'minLevel:100,maxLevel:110,rarity:Epic',
			limit: 30,
		},
	},
	{
		name: 'items.get',
		call: () => Items.get(ctx, { itemId: 'item/one' }),
		path: '/df/items/item%2Fone',
	},
	{
		name: 'items.shop',
		call: () => Items.shop(ctx, { itemId: 'item-id' }),
		path: '/df/items/item-id/shop',
	},
	{
		name: 'items.obtain',
		call: () => Items.obtain(koreaCtx, { itemId: 'item-id' }),
		path: '/df/items/item-id/obtain',
		baseUrl: 'https://api.neople.co.kr',
	},
	{
		name: 'items.multi',
		call: () => Items.multi(ctx, { itemIds: ['item-1', 'item-2'] }),
		path: '/df/multi/items',
		query: { itemIds: 'item-1,item-2' },
	},
	{
		name: 'items.hashtags',
		call: () => Items.hashtags(ctx, {}),
		path: '/df/item-hashtag',
	},
	{
		name: 'sets.search',
		call: () =>
			Sets.search(ctx, {
				setItemName: 'Blue Beryl',
				limit: 30,
				wordType: 'match',
			}),
		path: '/df/setitems',
		query: { setItemName: 'Blue Beryl', limit: 30, wordType: 'match' },
	},
	{
		name: 'sets.get',
		call: () => Sets.get(ctx, { setItemId: 'set-id' }),
		path: '/df/setitems/set-id',
	},
	{
		name: 'sets.multi',
		call: () => Sets.multi(koreaCtx, { setItemIds: ['set-a', 'set-b'] }),
		path: '/df/multi/setitems',
		query: { setItemIds: 'set-a,set-b' },
		baseUrl: 'https://api.neople.co.kr',
	},
	{ name: 'jobs.list', call: () => Jobs.list(ctx, {}), path: '/df/jobs' },
	{
		name: 'skills.list',
		call: () => Skills.list(ctx, { jobId: 'job-id', jobGrowId: 'growth-id' }),
		path: '/df/skills/job-id',
		query: { jobGrowId: 'growth-id' },
	},
	{
		name: 'skills.get',
		call: () => Skills.get(ctx, { jobId: 'job-id', skillId: 'skill-id' }),
		path: '/df/skills/job-id/skill-id',
	},
	{
		name: 'skills.multi',
		call: () =>
			Skills.multi(ctx, { jobId: 'job-id', skillIds: ['skill-a', 'skill-b'] }),
		path: '/df/multi/skills/job-id',
		query: { skillIds: 'skill-a,skill-b' },
		baseUrl: 'https://api.neople.co.kr',
	},
	{
		name: 'auction.search',
		call: () =>
			Auction.search(koreaCtx, {
				itemName: 'Blue Beryl Armor',
				limit: 400,
				sort: { unitPrice: 'asc' },
				minLevel: 100,
				maxLevel: 110,
			}),
		path: '/df/auction',
		query: {
			itemName: 'Blue Beryl Armor',
			limit: 400,
			sort: { unitPrice: 'asc' },
			q: 'minLevel:100,maxLevel:110',
		},
		baseUrl: 'https://api.neople.co.kr',
	},
	{
		name: 'auction.get',
		call: () => Auction.get(koreaCtx, { auctionNo: 12345 }),
		path: '/df/auction/12345',
		baseUrl: 'https://api.neople.co.kr',
	},
	{
		name: 'auction.soldSearch',
		call: () =>
			Auction.soldSearch(koreaCtx, {
				itemIds: ['item-a', 'item-b'],
				limit: 100,
			}),
		path: '/df/auction-sold',
		query: { itemIds: 'item-a,item-b', limit: 100 },
		baseUrl: 'https://api.neople.co.kr',
	},
	{
		name: 'avatarMarket.search',
		call: () =>
			AvatarMarket.search(koreaCtx, {
				title: 'Premium avatar listing',
				sort: { price: 'desc' },
				avatarSet: true,
				minPrice: 1000,
			}),
		path: '/df/avatar-market/sale',
		query: {
			title: 'Premium avatar listing',
			sort: { price: 'desc' },
			avatarSet: true,
			minPrice: 1000,
		},
		baseUrl: 'https://api.neople.co.kr',
	},
	{
		name: 'avatarMarket.get',
		call: () => AvatarMarket.get(koreaCtx, { goodsNo: 12345 }),
		path: '/df/avatar-market/sale/12345',
		baseUrl: 'https://api.neople.co.kr',
	},
	{
		name: 'avatarMarket.soldSearch',
		call: () =>
			AvatarMarket.soldSearch(koreaCtx, { hashtag: 'premium', limit: 50 }),
		path: '/df/avatar-market/sold',
		query: { hashtag: 'premium', limit: 50 },
		baseUrl: 'https://api.neople.co.kr',
	},
	{
		name: 'avatarMarket.getSold',
		call: () => AvatarMarket.getSold(koreaCtx, { goodsNo: 12345 }),
		path: '/df/avatar-market/sold/12345',
		baseUrl: 'https://api.neople.co.kr',
	},
	{
		name: 'avatarMarket.hashtags',
		call: () => AvatarMarket.hashtags(koreaCtx, { hashtagType: 'category' }),
		path: '/df/avatar-market/hashtag',
		query: { hashtagType: 'category' },
		baseUrl: 'https://api.neople.co.kr',
	},
];

beforeEach(() => {
	mockedRequest.mockReset();
	mockedLogEvent.mockReset();
	mockedRequest.mockResolvedValue({ rows: [], marker: 'parsed' });
});

describe('Dungeon Fighter Online GET endpoints', () => {
	it('sends every documented route and returns the Zod-parsed response', async () => {
		expect(scenarios).toHaveLength(36);
		for (const scenario of scenarios) {
			const result = await scenario.call();
			expect(result).toEqual({ rows: [], marker: 'parsed' });
			const lastCall = mockedRequest.mock.calls.at(-1);
			expect(lastCall?.[0]).toBe(scenario.path);
			expect(lastCall?.[1]).toBe('test-neople-key');
			expect(lastCall?.[2]?.baseUrl).toBe(
				scenario.baseUrl ?? DUNGEON_FIGHTER_ONLINE_API_BASE,
			);
			if (scenario.query === undefined) {
				expect(lastCall?.[2]?.query).toBeUndefined();
			} else {
				expect(lastCall?.[2]?.query).toMatchObject(scenario.query);
			}
		}
		expect(mockedRequest).toHaveBeenCalledTimes(36);
	});

	it('rejects invalid strict input before making a request', async () => {
		await expect(
			Characters.search(ctx, {
				serverId: 'cain',
				characterName: 'Slayer',
				jobGrowId: 'growth-id',
			}),
		).rejects.toThrow();
		await expect(Items.search(ctx, {})).rejects.toThrow();
		await expect(
			Items.multi(ctx, {
				itemIds: Array.from({ length: 16 }, (_, i) => `item-${i}`),
			}),
		).rejects.toThrow();
		const unsupportedCallback = { callback: 'not-a-documented-field' };
		await expect(Servers.get(ctx, unsupportedCallback)).rejects.toThrow();
		await expect(Auction.search(ctx, { itemId: 'item-id' })).rejects.toThrow(
			/region: korea/,
		);
		expect(mockedRequest).not.toHaveBeenCalled();
	});

	it('applies region-specific character search and fame bounds before the request', async () => {
		await expect(
			Characters.search(ctx, {
				serverId: 'cain',
				characterName: 'Slayer',
				limit: 51,
			}),
		).rejects.toThrow(/limit cannot exceed 50/);
		await expect(
			Characters.search(ctx, {
				serverId: 'cain',
				characterName: 'abc',
				wordType: 'full',
			}),
		).rejects.toThrow(/requires at least 4 characters/);
		await expect(
			Characters.fame(koreaCtx, {
				serverId: 'all',
				minFame: 48_000,
				maxFame: 50_000,
			}),
		).resolves.toBeDefined();
		await expect(
			Characters.fame(koreaCtx, {
				serverId: 'all',
				minFame: 47_999,
				maxFame: 50_000,
			}),
		).rejects.toThrow(/range cannot exceed 2,000/);
	});

	it('keeps character names and identifiers out of completion logs', async () => {
		await Characters.search(ctx, {
			serverId: 'cain',
			characterName: 'PrivateCharacterName',
		});
		expect(mockedLogEvent).toHaveBeenCalledTimes(1);
		expect(mockedLogEvent.mock.calls[0]?.[2]).toEqual({});
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'PrivateCharacterName',
		);
	});
});
