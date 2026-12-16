import 'dotenv/config';
import { makeTrelloRequest, trelloKey } from './client';
import type {
	BoardsCreateResponse,
	BoardsGetResponse,
	BoardsListResponse,
	BoardsUpdateResponse,
	CardsCreateResponse,
	CardsGetResponse,
	CardsListOnBoardResponse,
	CardsListResponse,
	CardsUpdateResponse,
	ChecklistsCreateResponse,
	ChecklistsGetResponse,
	LabelsCreateResponse,
	LabelsListResponse,
	ListsArchiveResponse,
	ListsCreateResponse,
	ListsGetResponse,
	ListsListResponse,
	MembersGetResponse,
	MembersListResponse,
} from './endpoints/types';
import { TrelloEndpointOutputSchemas } from './endpoints/types';

const { TRELLO_TOKEN, TRELLO_API_KEY } = process.env;
const credentials =
	TRELLO_TOKEN && TRELLO_API_KEY ? trelloKey(TRELLO_API_KEY, TRELLO_TOKEN) : '';
if (!credentials)
	console.warn(
		'Skipping live Trello tests. Set TRELLO_TOKEN and TRELLO_API_KEY.',
	);
const describeLive = credentials ? describe : describe.skip;

let boardId: string;
let listId: string;
let cardId: string;

// Track resources created by this test suite for teardown
let setupCreatedBoardId: string | undefined;
let setupCreatedListId: string | undefined;
let setupCreatedCardId: string | undefined;
let testCreatedBoardId: string | undefined;
let testCreatedListId: string | undefined;
let testCreatedCardId: string | undefined;
let testCreatedChecklistId: string | undefined;
let testCreatedLabelId: string | undefined;

beforeAll(async () => {
	if (!credentials) return;
	// ── board ──────────────────────────────────────────────────────────────────
	const boards = await makeTrelloRequest<BoardsListResponse>(
		'members/me/boards',
		credentials,
		{ method: 'GET', query: { filter: 'all', fields: 'id,name,closed' } },
	);
	boardId = boards.find((b) => !b.closed)?.id ?? boards[0]?.id ?? '';

	if (!boardId) {
		const newBoard = await makeTrelloRequest<BoardsCreateResponse>(
			'boards',
			credentials,
			{
				method: 'POST',
				body: { name: 'Corsair Test Board', defaultLists: true },
			},
		);
		boardId = newBoard.id;
		setupCreatedBoardId = newBoard.id;
	}

	// ── list ───────────────────────────────────────────────────────────────────
	if (boardId) {
		const lists = await makeTrelloRequest<ListsListResponse>(
			`boards/${boardId}/lists`,
			credentials,
			{ method: 'GET', query: { filter: 'open' } },
		);
		listId = lists[0]?.id ?? '';

		if (!listId) {
			const newList = await makeTrelloRequest<ListsCreateResponse>(
				'lists',
				credentials,
				{
					method: 'POST',
					body: { name: 'Corsair Test List', idBoard: boardId },
				},
			);
			listId = newList.id;
			setupCreatedListId = newList.id;
		}
	}

	// ── card ───────────────────────────────────────────────────────────────────
	if (listId) {
		const cards = await makeTrelloRequest<CardsListResponse>(
			`lists/${listId}/cards`,
			credentials,
			{ method: 'GET', query: { filter: 'open' } },
		);
		cardId = cards[0]?.id ?? '';

		if (!cardId) {
			const newCard = await makeTrelloRequest<CardsCreateResponse>(
				'cards',
				credentials,
				{ method: 'POST', body: { name: 'Corsair Test Card', idList: listId } },
			);
			cardId = newCard.id;
			setupCreatedCardId = newCard.id;
		}
	}
});

afterAll(async () => {
	const del = async (path: string) => {
		try {
			await makeTrelloRequest(`${path}`, credentials, { method: 'DELETE' });
		} catch (e) {
			console.warn(`Teardown: failed to delete ${path}`, e);
		}
	};
	const archive = async (listId: string) => {
		try {
			await makeTrelloRequest(`lists/${listId}/closed`, credentials, {
				method: 'PUT',
				body: { value: true },
			});
		} catch (e) {
			console.warn(`Teardown: failed to archive list ${listId}`, e);
		}
	};

	if (testCreatedChecklistId) await del(`checklists/${testCreatedChecklistId}`);
	if (testCreatedLabelId) await del(`labels/${testCreatedLabelId}`);
	if (testCreatedCardId) await del(`cards/${testCreatedCardId}`);
	if (testCreatedListId) await archive(testCreatedListId);
	if (testCreatedBoardId) await del(`boards/${testCreatedBoardId}`);
	if (setupCreatedCardId) await del(`cards/${setupCreatedCardId}`);
	if (setupCreatedListId) await archive(setupCreatedListId);
	if (setupCreatedBoardId) await del(`boards/${setupCreatedBoardId}`);
});

describeLive('Trello API Type Tests', () => {
	describe('boards', () => {
		it('boardsList returns correct type', async () => {
			const response = await makeTrelloRequest<BoardsListResponse>(
				'members/me/boards',
				credentials,
				{
					method: 'GET',
					query: { filter: 'all', fields: 'id,name,closed,url' },
				},
			);

			TrelloEndpointOutputSchemas.boardsList.parse(response);
		});

		it('boardsGet returns correct type', async () => {
			const response = await makeTrelloRequest<BoardsGetResponse>(
				`boards/${boardId}`,
				credentials,
				{ method: 'GET' },
			);

			TrelloEndpointOutputSchemas.boardsGet.parse(response);
		});

		it('boardsCreate returns correct type', async () => {
			const response = await makeTrelloRequest<BoardsCreateResponse>(
				'boards',
				credentials,
				{
					method: 'POST',
					body: { name: `Test Board ${Date.now()}`, defaultLists: false },
				},
			);
			testCreatedBoardId = response.id;

			TrelloEndpointOutputSchemas.boardsCreate.parse(response);
		});

		it('boardsUpdate returns correct type', async () => {
			const response = await makeTrelloRequest<BoardsUpdateResponse>(
				`boards/${boardId}`,
				credentials,
				{
					method: 'PUT',
					body: { desc: `Updated at ${new Date().toISOString()}` },
				},
			);

			TrelloEndpointOutputSchemas.boardsUpdate.parse(response);
		});
	});

	describe('lists', () => {
		it('listsList returns correct type', async () => {
			const response = await makeTrelloRequest<ListsListResponse>(
				`boards/${boardId}/lists`,
				credentials,
				{ method: 'GET', query: { filter: 'open' } },
			);

			TrelloEndpointOutputSchemas.listsList.parse(response);
		});

		it('listsList with nested cards returns correct type', async () => {
			const response = await makeTrelloRequest<ListsListResponse>(
				`boards/${boardId}/lists`,
				credentials,
				{ method: 'GET', query: { filter: 'open', cards: 'open' } },
			);

			const parsed = TrelloEndpointOutputSchemas.listsList.parse(response);
			expect(parsed.every((l) => Array.isArray(l.cards))).toBe(true);
		});

		it('listsGet returns correct type', async () => {
			const response = await makeTrelloRequest<ListsGetResponse>(
				`lists/${listId}`,
				credentials,
				{ method: 'GET' },
			);

			TrelloEndpointOutputSchemas.listsGet.parse(response);
		});

		it('listsCreate returns correct type', async () => {
			const response = await makeTrelloRequest<ListsCreateResponse>(
				'lists',
				credentials,
				{
					method: 'POST',
					body: { name: `Test List ${Date.now()}`, idBoard: boardId },
				},
			);
			testCreatedListId = response.id;

			TrelloEndpointOutputSchemas.listsCreate.parse(response);
		});

		it('listsArchive returns correct type', async () => {
			// Create a throwaway list so the shared listId stays open for card tests
			const throwaway = await makeTrelloRequest<ListsCreateResponse>(
				'lists',
				credentials,
				{
					method: 'POST',
					body: { name: `Throwaway List ${Date.now()}`, idBoard: boardId },
				},
			);

			const response = await makeTrelloRequest<ListsArchiveResponse>(
				`lists/${throwaway.id}/closed`,
				credentials,
				{ method: 'PUT', body: { value: true } },
			);

			TrelloEndpointOutputSchemas.listsArchive.parse(response);
		});
	});

	describe('cards', () => {
		it('cardsList returns correct type', async () => {
			const response = await makeTrelloRequest<CardsListResponse>(
				`lists/${listId}/cards`,
				credentials,
				{ method: 'GET', query: { filter: 'open' } },
			);

			TrelloEndpointOutputSchemas.cardsList.parse(response);
		});

		it('cardsListOnBoard returns correct type', async () => {
			const response = await makeTrelloRequest<CardsListOnBoardResponse>(
				`boards/${boardId}/cards`,
				credentials,
				{ method: 'GET', query: { filter: 'open', limit: 50 } },
			);

			const parsed =
				TrelloEndpointOutputSchemas.cardsListOnBoard.parse(response);
			expect(parsed.every((c) => c.idBoard === boardId)).toBe(true);
		});

		it('cardsGet returns correct type', async () => {
			const response = await makeTrelloRequest<CardsGetResponse>(
				`cards/${cardId}`,
				credentials,
				{ method: 'GET' },
			);

			TrelloEndpointOutputSchemas.cardsGet.parse(response);
		});

		it('cardsCreate returns correct type', async () => {
			const response = await makeTrelloRequest<CardsCreateResponse>(
				'cards',
				credentials,
				{
					method: 'POST',
					body: {
						name: `Test Card ${Date.now()}`,
						idList: listId,
						desc: 'Created by Corsair automated test',
					},
				},
			);
			testCreatedCardId = response.id;

			TrelloEndpointOutputSchemas.cardsCreate.parse(response);
		});

		it('cardsUpdate returns correct type', async () => {
			const response = await makeTrelloRequest<CardsUpdateResponse>(
				`cards/${cardId}`,
				credentials,
				{
					method: 'PUT',
					body: { desc: `Updated at ${new Date().toISOString()}` },
				},
			);

			TrelloEndpointOutputSchemas.cardsUpdate.parse(response);
		});
	});

	describe('members', () => {
		it('membersGet returns correct type', async () => {
			const response = await makeTrelloRequest<MembersGetResponse>(
				'members/me',
				credentials,
				{ method: 'GET' },
			);

			TrelloEndpointOutputSchemas.membersGet.parse(response);
		});

		it('membersList returns correct type', async () => {
			const response = await makeTrelloRequest<MembersListResponse>(
				`boards/${boardId}/members`,
				credentials,
				{ method: 'GET' },
			);

			TrelloEndpointOutputSchemas.membersList.parse(response);
		});
	});

	describe('labels', () => {
		it('labelsList returns correct type', async () => {
			const response = await makeTrelloRequest<LabelsListResponse>(
				`boards/${boardId}/labels`,
				credentials,
				{ method: 'GET' },
			);

			TrelloEndpointOutputSchemas.labelsList.parse(response);
		});

		it('labelsCreate returns correct type', async () => {
			const response = await makeTrelloRequest<LabelsCreateResponse>(
				'labels',
				credentials,
				{
					method: 'POST',
					body: {
						name: `Test Label ${Date.now()}`,
						color: 'blue',
						idBoard: boardId,
					},
				},
			);
			testCreatedLabelId = response.id;

			TrelloEndpointOutputSchemas.labelsCreate.parse(response);
		});
	});

	describe('checklists', () => {
		it('checklistsCreate returns correct type', async () => {
			const response = await makeTrelloRequest<ChecklistsCreateResponse>(
				'checklists',
				credentials,
				{
					method: 'POST',
					body: { idCard: cardId, name: `Test Checklist ${Date.now()}` },
				},
			);
			testCreatedChecklistId = response.id;

			TrelloEndpointOutputSchemas.checklistsCreate.parse(response);
		});

		it('checklistsGet returns correct type', async () => {
			const cardResponse = await makeTrelloRequest<CardsGetResponse>(
				`cards/${cardId}`,
				credentials,
				{ method: 'GET', query: { checklists: 'all' } },
			);

			const checklistId = cardResponse.idChecklists?.[0];
			if (!checklistId) {
				throw new Error('No checklist found for card');
			}

			const response = await makeTrelloRequest<ChecklistsGetResponse>(
				`checklists/${checklistId}`,
				credentials,
				{ method: 'GET' },
			);

			TrelloEndpointOutputSchemas.checklistsGet.parse(response);
		});
	});
});
