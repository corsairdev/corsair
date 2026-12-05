import { ApiError, request } from 'corsair/http';
import { jinaEndpointsNested } from './endpoints';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = jest.mocked(request);
const ctx = { key: 'test-key' };

function sent() {
	return {
		config: mockRequest.mock.calls[0]?.[0],
		options: mockRequest.mock.calls[0]?.[1],
	};
}

describe('jina endpoints', () => {
	beforeEach(() => mockRequest.mockReset());

	it('reads a page and does not keep the body on failure', async () => {
		mockRequest.mockResolvedValue({
			data: { title: 'Example', url: 'https://example.com', content: 'Hello' },
		});
		const result = await jinaEndpointsNested.reader.read(ctx as never, {
			url: 'https://example.com',
		});
		expect(result).toEqual({
			title: 'Example',
			url: 'https://example.com',
			content: 'Hello',
		});
		expect(sent().config?.BASE).toBe('https://r.jina.ai');
		expect(sent().config?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer test-key',
		});
		expect(sent().config?.TOKEN).toBeUndefined();
		expect(sent().options).toMatchObject({
			method: 'POST',
			url: '/',
			body: { url: 'https://example.com' },
		});
	});

	it('searches and returns titles', async () => {
		mockRequest.mockResolvedValue({
			data: [{ title: 'Jina', url: 'https://jina.ai', content: 'Search' }],
		});
		const result = await jinaEndpointsNested.search.search(ctx as never, {
			q: 'jina',
		});
		expect(result.results[0]).toMatchObject({
			title: 'Jina',
			url: 'https://jina.ai',
		});
		expect(sent().config?.BASE).toBe('https://s.jina.ai');
		expect(sent().options).toMatchObject({
			method: 'POST',
			url: '/search',
			body: { q: 'jina' },
		});
	});

	it('embeds text', async () => {
		mockRequest.mockResolvedValue({
			model: 'jina-embeddings-v3',
			usage: { total_tokens: 2 },
			data: [{ embedding: [0.1, 0.2] }],
		});
		const result = await jinaEndpointsNested.embeddings.create(ctx as never, {
			model: 'jina-embeddings-v3',
			input: 'hello',
		});
		expect(result).toMatchObject({
			model: 'jina-embeddings-v3',
			tokens: 2,
			embeddings: [[0.1, 0.2]],
		});
		expect(sent().options).toMatchObject({
			method: 'POST',
			url: '/v1/embeddings',
		});
	});

	it('reranks without returning the documents', async () => {
		mockRequest.mockResolvedValue({
			results: [
				{ index: 1, relevance_score: 0.9, document: { text: 'secret page' } },
			],
		});
		const result = await jinaEndpointsNested.rerank.create(ctx as never, {
			model: 'jina-reranker-v2-base-multilingual',
			query: 'hello',
			documents: ['a', 'b'],
		});
		expect(result.results).toEqual([{ index: 1, score: 0.9 }]);
		expect(JSON.stringify(result)).not.toContain('secret page');
	});

	it('lists and gets models', async () => {
		mockRequest.mockResolvedValue({ data: [{ id: 'jina-embeddings-v3' }] });
		const listed = await jinaEndpointsNested.models.list(ctx as never, {});
		expect(listed.models).toEqual([{ id: 'jina-embeddings-v3' }]);
		expect(sent().options).toMatchObject({ method: 'GET', url: '/v1/models' });

		mockRequest.mockResolvedValue({ id: 'jina-ai/jina-embeddings-v3' });
		const one = await jinaEndpointsNested.models.get(ctx as never, {
			model_id: 'jina-ai/jina-embeddings-v3',
		});
		expect(one.id).toBe('jina-ai/jina-embeddings-v3');
		expect(mockRequest.mock.calls[1]?.[1]).toMatchObject({
			method: 'GET',
			url: '/v1/models/jina-ai/jina-embeddings-v3',
		});
	});

	it('rejects a model id that is a path', async () => {
		await expect(
			jinaEndpointsNested.models.get(ctx as never, { model_id: '../admin' }),
		).rejects.toThrow(/Invalid model id/);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('strips the provider body from a failed call', async () => {
		const error = new ApiError(
			{ method: 'POST', url: 'https://r.jina.ai/' },
			{
				url: 'https://r.jina.ai/',
				ok: false,
				status: 401,
				statusText: 'Unauthorized',
				body: { message: 'bad key' },
			},
			'bad',
		);
		mockRequest.mockRejectedValue(error);
		await expect(
			jinaEndpointsNested.reader.read(ctx as never, {
				url: 'https://example.com',
			}),
		).rejects.toMatchObject({ status: 401, body: undefined, url: '' });
	});
});
