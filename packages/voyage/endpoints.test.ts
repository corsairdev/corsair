import { ApiError, request } from 'corsair/http';
import { voyageEndpointsNested } from './endpoints';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = jest.mocked(request);
const ctx = { key: 'test-key' };

describe('voyage endpoints', () => {
	beforeEach(() => mockRequest.mockReset());

	it('embeds text', async () => {
		mockRequest.mockResolvedValue({
			model: 'voyage-4',
			usage: { total_tokens: 2 },
			data: [{ embedding: [0.1, 0.2], index: 0 }],
		});
		const result = await voyageEndpointsNested.embed.create(ctx as never, {
			model: 'voyage-4',
			input: 'hello',
			input_type: 'document',
		});
		expect(result).toMatchObject({
			model: 'voyage-4',
			tokens: 2,
			embeddings: [[0.1, 0.2]],
		});
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.voyageai.com',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer test-key',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/v1/embeddings',
			body: { model: 'voyage-4', input: 'hello', input_type: 'document' },
		});
	});

	it('reranks without returning the documents', async () => {
		mockRequest.mockResolvedValue({
			model: 'rerank-2.5',
			usage: { total_tokens: 8 },
			data: [{ index: 0, relevance_score: 0.8, document: 'secret page' }],
		});
		const result = await voyageEndpointsNested.rerank.create(ctx as never, {
			model: 'rerank-2.5',
			query: 'hello',
			documents: ['secret page', 'other'],
		});
		expect(result.results).toEqual([{ index: 0, score: 0.8 }]);
		expect(JSON.stringify(result)).not.toContain('secret page');
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/v1/rerank',
		});
	});

	it('strips the provider body from a failed call', async () => {
		const error = new ApiError(
			{ method: 'POST', url: 'https://api.voyageai.com/v1/embeddings' },
			{
				url: 'https://api.voyageai.com/v1/embeddings',
				ok: false,
				status: 401,
				statusText: 'Unauthorized',
				body: { detail: 'bad key' },
			},
			'bad',
		);
		mockRequest.mockRejectedValue(error);
		await expect(
			voyageEndpointsNested.embed.create(ctx as never, {
				model: 'voyage-4',
				input: 'hello',
			}),
		).rejects.toMatchObject({ status: 401, body: undefined, url: '' });
	});
});
