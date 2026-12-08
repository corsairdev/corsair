import { ApiError, request } from 'corsair/http';
import { langbaseEndpointsNested as api } from './endpoints';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = jest.mocked(request);
const ctx = { key: 'test-key' };
const thread = '5c99a194-b084-4abb-9fb7-3045e4f7c4d4';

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
		name: 'checks health',
		run: () => api.health.get(ctx as never, {}),
		method: 'GET',
		url: '/health',
		response: { status: 'ok' },
		expect: { ok: true },
	},
	{
		name: 'lists models',
		run: () => api.models.list(ctx as never, {}),
		method: 'GET',
		url: '/v1/models',
		response: { data: [{ id: 'openai:gpt-4o-mini' }] },
		expect: { models: ['openai:gpt-4o-mini'] },
	},
	{
		name: 'lists pipes without prompts',
		run: () => api.pipes.list(ctx as never, {}),
		method: 'GET',
		url: '/v1/pipes',
		response: [
			{
				name: 'summary',
				model: 'openai:gpt-4o-mini',
				messages: [{ content: 'secret prompt' }],
			},
		],
		expect: { pipes: [{ name: 'summary', model: 'openai:gpt-4o-mini' }] },
		hidden: 'secret prompt',
	},
	{
		name: 'reads a pipe',
		run: () =>
			api.pipes.get(ctx as never, {
				owner_login: 'acme',
				pipe_name: 'summary',
			}),
		method: 'GET',
		url: '/v1/pipes/acme/summary',
		response: { name: 'summary', status: 'private', prompt: 'secret prompt' },
		expect: { name: 'summary', status: 'private' },
		hidden: 'secret prompt',
	},
	{
		name: 'creates a pipe',
		run: () =>
			api.pipes.create(ctx as never, {
				name: 'summary',
				model: 'openai:gpt-4o-mini',
			}),
		method: 'POST',
		url: '/v1/pipes',
		body: { name: 'summary', model: 'openai:gpt-4o-mini' },
		response: { name: 'summary', model: 'openai:gpt-4o-mini' },
		expect: { name: 'summary', model: 'openai:gpt-4o-mini' },
	},
	{
		name: 'updates a pipe',
		run: () =>
			api.pipes.update(ctx as never, {
				pipe_name: 'summary',
				description: 'Short',
			}),
		method: 'POST',
		url: '/v1/pipes/summary',
		body: { description: 'Short' },
		response: { name: 'summary', description: 'Short' },
		expect: { name: 'summary', description: 'Short' },
	},
	{
		name: 'lists memories',
		run: () => api.memory.list(ctx as never, {}),
		method: 'GET',
		url: '/v1/memory',
		response: [
			{ name: 'docs', description: 'Product docs', owner_login: 'acme' },
		],
		expect: {
			memories: [
				{ name: 'docs', description: 'Product docs', owner_login: 'acme' },
			],
		},
	},
	{
		name: 'creates a memory',
		run: () =>
			api.memory.create(ctx as never, {
				name: 'docs',
				description: 'Product docs',
			}),
		method: 'POST',
		url: '/v1/memory',
		body: { name: 'docs', description: 'Product docs' },
		response: { name: 'docs', description: 'Product docs' },
		expect: { name: 'docs', description: 'Product docs' },
	},
	{
		name: 'deletes a memory',
		run: () => api.memory.delete(ctx as never, { memory_name: 'docs' }),
		method: 'DELETE',
		url: '/v1/memory/docs',
		response: { success: true },
		expect: { success: true },
	},
	{
		name: 'lists documents without their text',
		run: () => api.memory.documents(ctx as never, { memory_name: 'docs' }),
		method: 'GET',
		url: '/v1/memory/docs/documents',
		response: [{ name: 'guide.pdf', status: 'ready', content: 'secret page' }],
		expect: { documents: [{ name: 'guide.pdf', status: 'ready' }] },
		hidden: 'secret page',
	},
	{
		name: 'creates a thread',
		run: () =>
			api.threads.create(ctx as never, {
				messages: [{ role: 'user', content: 'Hello' }],
			}),
		method: 'POST',
		url: '/v1/threads',
		body: { messages: [{ role: 'user', content: 'Hello' }] },
		response: {
			id: thread,
			created_at: 1714322048,
			metadata: { topic: 'support' },
		},
		expect: {
			id: thread,
			created_at: 1714322048,
			metadata: { topic: 'support' },
		},
	},
	{
		name: 'reads a thread',
		run: () => api.threads.get(ctx as never, { thread_id: thread }),
		method: 'GET',
		url: `/v1/threads/${thread}`,
		response: { id: thread, created_at: 1, metadata: {} },
		expect: { id: thread, created_at: 1, metadata: {} },
	},
	{
		name: 'updates thread metadata',
		run: () =>
			api.threads.update(ctx as never, {
				thread_id: thread,
				metadata: { topic: 'billing' },
			}),
		method: 'POST',
		url: `/v1/threads/${thread}`,
		body: { metadata: { topic: 'billing' } },
		response: { id: thread, metadata: { topic: 'billing' } },
		expect: { id: thread, metadata: { topic: 'billing' } },
	},
	{
		name: 'deletes a thread',
		run: () => api.threads.delete(ctx as never, { thread_id: thread }),
		method: 'DELETE',
		url: `/v1/threads/${thread}`,
		response: { success: true },
		expect: { success: true },
	},
	{
		name: 'lists messages',
		run: () => api.messages.list(ctx as never, { thread_id: thread }),
		method: 'GET',
		url: `/v1/threads/${thread}/messages`,
		response: [{ id: 'msg-1', role: 'user', content: 'Hello' }],
		expect: { messages: [{ id: 'msg-1', role: 'user', content: 'Hello' }] },
	},
	{
		name: 'appends messages',
		run: () =>
			api.messages.create(ctx as never, {
				thread_id: thread,
				messages: [{ role: 'user', content: 'Hello' }],
			}),
		method: 'POST',
		url: `/v1/threads/${thread}/messages`,
		body: { messages: [{ role: 'user', content: 'Hello' }] },
		response: [{ id: 'msg-1', role: 'user', content: 'Hello' }],
		expect: { messages: [{ id: 'msg-1', role: 'user', content: 'Hello' }] },
	},
	{
		name: 'updates a message',
		run: () =>
			api.messages.update(ctx as never, {
				thread_id: thread,
				message_id: 'msg-1',
				content: 'Hello again',
			}),
		method: 'POST',
		url: `/v1/threads/${thread}/messages/msg-1`,
		body: { content: 'Hello again' },
		response: { id: 'msg-1', role: 'user', content: 'Hello again' },
		expect: {
			messages: [{ id: 'msg-1', role: 'user', content: 'Hello again' }],
		},
	},
	{
		name: 'deletes a message',
		run: () =>
			api.messages.delete(ctx as never, {
				thread_id: thread,
				message_id: 'msg-1',
			}),
		method: 'DELETE',
		url: `/v1/threads/${thread}/messages/msg-1`,
		response: { success: true },
		expect: { success: true },
	},
	{
		name: 'splits text',
		run: () =>
			api.chunks.create(ctx as never, {
				content: 'Split this text.',
				chunkMaxLength: 512,
			}),
		method: 'POST',
		url: '/v1/chunker',
		body: { content: 'Split this text.', chunkMaxLength: 512 },
		response: { chunks: ['Split this text.'] },
		expect: { chunks: ['Split this text.'] },
	},
	{
		name: 'lists trace ids',
		run: () =>
			api.traces.list(ctx as never, {
				primitiveId: 'pipe_1',
				primitiveName: 'summary',
				limit: 10,
			}),
		method: 'GET',
		url: '/v1/traces',
		query: { primitiveId: 'pipe_1', primitiveName: 'summary', limit: 10 },
		response: [{ id: 'trc_1', metadata: { prompt: 'secret prompt' } }],
		expect: { traces: [{ id: 'trc_1' }] },
		hidden: 'secret prompt',
	},
];

describe('langbase endpoints', () => {
	beforeEach(() => mockRequest.mockReset());

	it.each(calls)('$name', async (call) => {
		mockRequest.mockResolvedValue(call.response);
		const result = await call.run();
		expect(result).toEqual(call.expect);
		if (call.hidden) expect(JSON.stringify(result)).not.toContain(call.hidden);
		const sent = mockRequest.mock.calls[0];
		expect(sent?.[0]?.BASE).toBe('https://api.langbase.com');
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

	it('rejects a path id that contains a slash', async () => {
		await expect(
			api.pipes.get(ctx as never, {
				owner_login: 'acme',
				pipe_name: '../other',
			}),
		).rejects.toThrow(/invalid pipe_name/);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('strips the provider body from a failed call', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{ method: 'GET', url: 'https://api.langbase.com/v1/models?key=secret' },
				{
					url: 'https://api.langbase.com/v1/models?key=secret',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { error: 'bad key' },
				},
				'bad',
			),
		);
		await expect(api.models.list(ctx as never, {})).rejects.toMatchObject({
			status: 401,
			body: undefined,
			url: '',
		});
	});
});
