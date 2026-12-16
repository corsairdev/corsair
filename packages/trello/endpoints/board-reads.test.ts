import type { TrelloContext } from '../index';
import { trelloEndpointSchemas } from '../index';
import { list as listCards, listOnBoard } from './cards';
import { list as listLists } from './lists';
import {
	TrelloEndpointInputSchemas,
	TrelloEndpointOutputSchemas,
} from './types';

// Shapes copied from Trello's documented responses for GET /boards/{id}/lists
// and the cards nested resource.
const card = {
	id: '560bf4dd7139286471dc009c',
	name: 'Grand Canyon National Park',
	idBoard: '560bf4298b3dda300c18d09c',
	idList: '560bf44ea68b16bd0fc2a9a9',
	closed: false,
	pos: 16384,
	labels: [],
	badges: { comments: 0, attachments: 2, due: null },
	due: null,
	shortUrl: 'https://trello.com/c/abc123',
	cover: { color: null, size: 'normal' },
};
const trelloList = {
	id: '560bf44ea68b16bd0fc2a9a9',
	name: 'Things to buy today',
	closed: false,
	pos: 2154,
	softLimit: null,
	idBoard: '560bf4298b3dda300c18d09c',
	subscribed: false,
	limits: { attachments: { perBoard: {} } },
};

const fetchMock = jest.fn<ReturnType<typeof fetch>, Parameters<typeof fetch>>();
const originalFetch = global.fetch;
beforeEach(() => {
	global.fetch = fetchMock;
	fetchMock.mockReset();
});
afterEach(() => {
	global.fetch = originalFetch;
});

function sent() {
	const [url, init] = fetchMock.mock.calls[0]!;
	return { url: new URL(String(url)), headers: new Headers(init?.headers) };
}

function context(key: string) {
	const db = {
		lists: { upsertByEntityId: jest.fn().mockResolvedValue(undefined) },
		cards: { upsertByEntityId: jest.fn().mockResolvedValue(undefined) },
	};
	// These endpoints only read the resolved key and two entity clients, so the
	// test builds just those and casts once here.
	const ctx = {
		key,
		db,
		$getAccountId: async () => 'account',
	} as unknown as TrelloContext;
	return { ctx, db };
}

describe('cards.listOnBoard', () => {
	it('reads every card on a board with filter and paging', async () => {
		fetchMock.mockResolvedValueOnce(Response.json([card]));
		const { ctx, db } = context('access');

		const result = await listOnBoard(ctx, {
			boardId: 'board1',
			filter: 'open',
			fields: 'name,idList',
			limit: 100,
			before: 'card9',
		});

		const { url, headers } = sent();
		expect(url.origin + url.pathname).toBe(
			'https://api.trello.com/1/boards/board1/cards',
		);
		expect(Object.fromEntries(url.searchParams)).toEqual({
			filter: 'open',
			fields: 'name,idList',
			limit: '100',
			before: 'card9',
		});
		expect(headers.get('Authorization')).toBe('Bearer access');
		expect(result).toEqual([card]);
		// A fields projection returns partial cards; storing them would replace
		// the stored cards' other fields, so they are not stored.
		expect(db.cards.upsertByEntityId).not.toHaveBeenCalled();
	});

	it('stores whole cards when no fields projection is asked for', async () => {
		fetchMock.mockResolvedValueOnce(Response.json([card]));
		const { ctx, db } = context('access');

		await listOnBoard(ctx, { boardId: 'board1' });

		expect(db.cards.upsertByEntityId).toHaveBeenCalledWith(card.id, card);
	});

	it('keeps the board id inside one path segment', async () => {
		fetchMock.mockResolvedValueOnce(Response.json([]));
		const { ctx } = context('access');

		await listOnBoard(ctx, { boardId: 'b1/../members/me?fields=id' });

		expect(sent().url.pathname).toBe(
			'/1/boards/b1%2F..%2Fmembers%2Fme%3Ffields%3Did/cards',
		);
	});

	it('refuses an out-of-range limit before calling Trello', async () => {
		const { ctx } = context('access');

		await expect(
			listOnBoard(ctx, { boardId: 'board1', limit: 1001 }),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('sends the app key and member token as query params for api_key accounts', async () => {
		fetchMock.mockResolvedValueOnce(Response.json([]));
		const { ctx } = context('app-key|member-token');

		await listOnBoard(ctx, { boardId: 'board1' });

		const { url, headers } = sent();
		expect(url.pathname).toBe('/1/boards/board1/cards');
		expect(url.searchParams.get('key')).toBe('app-key');
		expect(url.searchParams.get('token')).toBe('member-token');
		expect(headers.get('Authorization')).toBeNull();
	});

	it('rejects a limit outside Trello 1-1000 range', () => {
		const schema = TrelloEndpointInputSchemas.cardsListOnBoard;
		expect(schema.safeParse({ boardId: 'b', limit: 1001 }).success).toBe(false);
		expect(schema.safeParse({ boardId: 'b', limit: 0 }).success).toBe(false);
		expect(schema.safeParse({ boardId: 'b', limit: 1000 }).success).toBe(true);
	});

	it('is registered with its input and output schemas', () => {
		expect(trelloEndpointSchemas['cards.listOnBoard'].input).toBe(
			TrelloEndpointInputSchemas.cardsListOnBoard,
		);
	});
});

describe('lists.list', () => {
	it("returns a board's lists and stores none when fields are projected", async () => {
		fetchMock.mockResolvedValueOnce(Response.json([trelloList]));
		const { ctx, db } = context('access');

		const result = await listLists(ctx, {
			boardId: 'board1',
			filter: 'open',
			fields: 'name,pos',
		});

		const { url } = sent();
		expect(url.pathname).toBe('/1/boards/board1/lists');
		expect(Object.fromEntries(url.searchParams)).toEqual({
			filter: 'open',
			fields: 'name,pos',
		});
		expect(TrelloEndpointOutputSchemas.listsList.parse(result)).toEqual([
			trelloList,
		]);
		// Projected lists are partial records, so they are not stored.
		expect(db.lists.upsertByEntityId).not.toHaveBeenCalled();
	});

	it('stores whole lists and never reads or stores cards', async () => {
		fetchMock.mockResolvedValueOnce(Response.json([trelloList]));
		const { ctx, db } = context('access');

		await listLists(ctx, { boardId: 'board1' });

		// Cards come only from cards.list / cards.listOnBoard, so a rule on
		// those operations also governs card reads.
		expect(sent().url.search).toBe('');
		expect(db.lists.upsertByEntityId).toHaveBeenCalledWith(
			trelloList.id,
			trelloList,
		);
		expect(db.cards.upsertByEntityId).not.toHaveBeenCalled();
	});

	it('does not accept a nested cards option', () => {
		const parsed = TrelloEndpointInputSchemas.listsList.parse({
			boardId: 'b',
			cards: 'open',
		});
		expect(parsed).not.toHaveProperty('cards');
	});
});

describe('cards.list', () => {
	it("reads one list's cards by list id", async () => {
		fetchMock.mockResolvedValueOnce(Response.json([card]));
		const { ctx } = context('access');

		const result = await listCards(ctx, { listId: 'list1', filter: 'open' });

		expect(sent().url.pathname).toBe('/1/lists/list1/cards');
		expect(sent().url.searchParams.get('filter')).toBe('open');
		expect(TrelloEndpointOutputSchemas.cardsList.parse(result)).toEqual([card]);
	});
});
