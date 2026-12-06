import { ApiError, request } from 'corsair/http';
import { cohereEndpointsNested } from './endpoints';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = jest.mocked(request);
const ctx = { key: 'test-key' };

describe('cohere endpoints', () => {
	beforeEach(() => mockRequest.mockReset());

	it('embeds texts and drops the echoed input', async () => {
		mockRequest.mockResolvedValue({
			id: 'emb_1',
			texts: ['secret sentence'],
			embeddings: { float: [[0.1, 0.2]] },
			meta: { billed_units: { input_tokens: 3 } },
		});
		const result = await cohereEndpointsNested.embed.create(ctx as never, {
			model: 'embed-v4.0',
			input_type: 'search_query',
			texts: ['secret sentence'],
		});
		expect(result).toEqual({
			id: 'emb_1',
			tokens: 3,
			embeddings: [[0.1, 0.2]],
		});
		expect(JSON.stringify(result)).not.toContain('secret sentence');
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe('https://api.cohere.com');
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer test-key',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/v2/embed',
		});
	});

	it('reranks without returning the documents', async () => {
		mockRequest.mockResolvedValue({
			id: 'rr_1',
			results: [
				{ index: 1, relevance_score: 0.9, document: { text: 'secret page' } },
			],
			meta: { billed_units: { search_units: 1 } },
		});
		const result = await cohereEndpointsNested.rerank.create(ctx as never, {
			model: 'rerank-v3.5',
			query: 'hello',
			documents: ['a', 'b'],
		});
		expect(result.results).toEqual([{ index: 1, score: 0.9 }]);
		expect(result.tokens).toBe(1);
		expect(JSON.stringify(result)).not.toContain('secret page');
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/v2/rerank',
		});
	});

	it('strips the provider body from a failed call', async () => {
		const error = new ApiError(
			{ method: 'POST', url: 'https://api.cohere.com/v2/embed' },
			{
				url: 'https://api.cohere.com/v2/embed',
				ok: false,
				status: 401,
				statusText: 'Unauthorized',
				body: { message: 'bad key' },
			},
			'bad',
		);
		mockRequest.mockRejectedValue(error);
		await expect(
			cohereEndpointsNested.embed.create(ctx as never, {
				model: 'embed-v4.0',
				input_type: 'search_query',
				texts: ['hello'],
			}),
		).rejects.toMatchObject({ status: 401, body: undefined, url: '' });
	});
});
