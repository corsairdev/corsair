import { request } from 'corsair/http';
import { get, list } from './endpoints/items';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = request as jest.MockedFunction<typeof request>;

// unknown: the endpoint context is large; these calls read only the key and auth type.
const ctx = {
	key: 'api-key',
	authType: 'api_key',
	options: {},
} as unknown as Parameters<typeof list>[0];

/** A fresh column value per call: the endpoints write `title` onto it. */
function columnValue() {
	return {
		id: 'status',
		column: { title: 'Status' },
		text: 'Done',
		value: '{"index":1}',
		type: 'status',
	};
}

function sentQuery(): string {
	// unknown: request options carry the GraphQL body.
	const options = mockRequest.mock.calls[0]?.[1] as unknown as {
		body?: { query?: string } | string;
	};
	const body =
		typeof options?.body === 'string'
			? JSON.parse(options.body)
			: options?.body;
	return String(body?.query ?? '').replace(/\s+/g, ' ');
}

beforeEach(() => mockRequest.mockReset());

describe('monday column values', () => {
	it('asks for the column title, not the removed column value title, and returns it as title (items.list)', async () => {
		mockRequest.mockResolvedValue({
			data: {
				boards: [
					{
						items_page: {
							cursor: null,
							items: [
								{ id: '1', name: 'Item', column_values: [columnValue()] },
							],
						},
					},
				],
			},
		} as never);

		const result = await list(ctx, { board_id: '10' });

		expect(sentQuery()).toContain(
			'column_values { id column { title } text value type }',
		);
		expect(
			result.boards[0]?.items_page.items[0]?.column_values?.[0],
		).toMatchObject({
			title: 'Status',
			text: 'Done',
		});
	});

	it('returns the column title as title (items.get)', async () => {
		mockRequest.mockResolvedValue({
			data: {
				items: [{ id: '1', name: 'Item', column_values: [columnValue()] }],
			},
		} as never);

		const result = await get(ctx, { item_id: '1' });

		expect(sentQuery()).toContain(
			'column_values { id column { title } text value type }',
		);
		expect(result.items[0]?.column_values?.[0]?.title).toBe('Status');
	});
});
