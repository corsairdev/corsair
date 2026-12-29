import { ApiError, request } from 'corsair/http';
import { memEndpointsNested as api } from './endpoints';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = jest.mocked(request);
const ctx = { key: 'test-key' };
const noteId = '01961d40-7a67-7049-a8a6-d5638cbaaeb9';
const collectionId = '01961d40-7a67-7049-a8a6-d5638cbaaeb8';

const calls: {
	name: string;
	run: () => Promise<unknown>;
	method: string;
	url: string;
	query?: Record<string, unknown>;
	body?: Record<string, unknown>;
	response: unknown;
	expect: unknown;
	hidden?: string;
}[] = [
	{
		name: 'creates a collection',
		run: () =>
			api.collections.create(ctx as never, {
				title: 'Acme',
				description: 'Customer notes',
			}),
		method: 'POST',
		url: '/v2/collections',
		body: { title: 'Acme', description: 'Customer notes' },
		response: { id: collectionId, title: 'Acme' },
		expect: { id: collectionId, title: 'Acme' },
	},
	{
		name: 'deletes a collection',
		run: () =>
			api.collections.delete(ctx as never, { collection_id: collectionId }),
		method: 'DELETE',
		url: `/v2/collections/${collectionId}`,
		response: { request_id: 'req-1' },
		expect: { success: true },
	},
	{
		name: 'reads a collection',
		run: () =>
			api.collections.get(ctx as never, { collection_id: collectionId }),
		method: 'GET',
		url: `/v2/collections/${collectionId}`,
		response: {
			id: collectionId,
			title: 'Acme',
			description: 'Customer notes',
		},
		expect: { id: collectionId, title: 'Acme', description: 'Customer notes' },
	},
	{
		name: 'lists collections',
		run: () => api.collections.list(ctx as never, { limit: 10 }),
		method: 'GET',
		url: '/v2/collections',
		query: { limit: 10 },
		response: {
			collections: [{ id: collectionId, title: 'Acme' }],
			next_page: 'cursor-1',
		},
		expect: {
			collections: [{ id: collectionId, title: 'Acme' }],
			next_page: 'cursor-1',
		},
	},
	{
		name: 'searches collections',
		run: () => api.collections.search(ctx as never, { query: 'acme' }),
		method: 'POST',
		url: '/v2/collections/search',
		body: { query: 'acme' },
		response: { collections: [{ id: collectionId, title: 'Acme' }] },
		expect: { collections: [{ id: collectionId, title: 'Acme' }] },
	},
	{
		name: 'creates a note without returning the body',
		run: () =>
			api.notes.create(ctx as never, {
				content: '# Launch\nsecret body',
			}),
		method: 'POST',
		url: '/v2/notes',
		body: { content: '# Launch\nsecret body' },
		response: { id: noteId, title: 'Launch', content: 'secret body' },
		expect: { id: noteId, title: 'Launch' },
		hidden: 'secret body',
	},
	{
		name: 'deletes a note',
		run: () => api.notes.delete(ctx as never, { note_id: noteId }),
		method: 'DELETE',
		url: `/v2/notes/${noteId}`,
		response: {},
		expect: { success: true },
	},
	{
		name: 'reads a note',
		run: () => api.notes.get(ctx as never, { note_id: noteId }),
		method: 'GET',
		url: `/v2/notes/${noteId}`,
		response: { id: noteId, title: 'Launch', content: 'The decision' },
		expect: { id: noteId, title: 'Launch', content: 'The decision' },
	},
	{
		name: 'lists note titles',
		run: () => api.notes.list(ctx as never, { limit: 5 }),
		method: 'GET',
		url: '/v2/notes',
		query: { limit: 5 },
		response: {
			notes: [{ id: noteId, title: 'Launch', content: 'secret body' }],
		},
		expect: { notes: [{ id: noteId, title: 'Launch' }] },
		hidden: 'secret body',
	},
	{
		name: 'searches note titles',
		run: () => api.notes.search(ctx as never, { query: 'launch', limit: 5 }),
		method: 'POST',
		url: '/v2/notes/search',
		query: { limit: 5 },
		body: { query: 'launch' },
		response: {
			notes: [{ id: noteId, title: 'Launch', content: 'secret body' }],
			snapshot_id: collectionId,
		},
		expect: {
			notes: [{ id: noteId, title: 'Launch' }],
			snapshot_id: collectionId,
		},
		hidden: 'secret body',
	},
	{
		name: 'saves content without echoing it',
		run: () =>
			api.content.save(ctx as never, {
				input: 'secret transcript',
				instructions: 'File under research',
			}),
		method: 'POST',
		url: '/v2/mem-it',
		body: {
			input: 'secret transcript',
			instructions: 'File under research',
		},
		response: { request_id: 'req-2', note: { content: 'secret transcript' } },
		expect: { request_id: 'req-2' },
		hidden: 'secret transcript',
	},
];

describe('mem endpoints', () => {
	beforeEach(() => mockRequest.mockReset());

	it.each(calls)('$name', async (call) => {
		mockRequest.mockResolvedValue(call.response);
		const result = await call.run();
		expect(result).toEqual(call.expect);
		if (call.hidden) expect(JSON.stringify(result)).not.toContain(call.hidden);
		const sent = mockRequest.mock.calls[0];
		expect(sent?.[0]?.BASE).toBe('https://api.mem.ai');
		expect(sent?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer test-key',
		});
		expect(sent?.[0]?.TOKEN).toBeUndefined();
		expect(sent?.[1]).toMatchObject({
			method: call.method,
			url: call.url,
			...(call.query ? { query: call.query } : {}),
			...(call.body ? { body: call.body } : {}),
		});
	});

	it('sends collection search without paging params', async () => {
		mockRequest.mockResolvedValue({ collections: [] });
		await api.collections.search(
			ctx as never,
			{
				query: 'acme',
				limit: 1,
				offset: 1,
			} as never,
		);
		const sent = mockRequest.mock.calls.at(-1)?.[1];
		expect(sent).toMatchObject({ body: { query: 'acme' } });
		expect(sent?.query).toBeUndefined();
	});

	it('rejects a note id that contains a slash', async () => {
		await expect(
			api.notes.get(ctx as never, { note_id: '../other' }),
		).rejects.toThrow(/invalid note_id/);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('strips the provider body from a failed call', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{ method: 'GET', url: 'https://api.mem.ai/v2/notes?key=secret' },
				{
					url: 'https://api.mem.ai/v2/notes?key=secret',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { error: 'bad key' },
				},
				'bad',
			),
		);
		await expect(api.notes.list(ctx as never, {})).rejects.toMatchObject({
			status: 401,
			body: undefined,
			url: '',
		});
	});
});
