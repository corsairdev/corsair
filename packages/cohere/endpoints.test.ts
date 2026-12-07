import { ApiError, request } from 'corsair/http';
import { cohereEndpointsNested } from './endpoints';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = jest.mocked(request);
// Endpoints read only `ctx.key`; a full CohereContext needs a database and the
// binder, so the tests pass just the key and cast it at the call.
const ctx = { key: 'test-key' };

// `unknown` because an error body is whatever JSON the provider sent; the
// `.catch((e: unknown) => e)` calls below hold whatever value was thrown.
function apiError(status: number, body: unknown): ApiError {
	return new ApiError(
		{ method: 'POST', url: 'https://api.cohere.com/v2/embed' },
		{
			url: 'https://api.cohere.com/v2/embed',
			ok: false,
			status,
			statusText: 'Error',
			body,
		},
		'failed',
		{ retryAfter: 7 },
	);
}

const embedArgs: {
	model: string;
	input_type: 'search_query';
	texts: string[];
} = {
	model: 'embed-v4.0',
	input_type: 'search_query',
	texts: ['secret sentence'],
};

describe('cohere endpoints', () => {
	beforeEach(() => mockRequest.mockReset());

	it('embeds texts and drops the echoed input', async () => {
		mockRequest.mockResolvedValue({
			id: 'emb_1',
			texts: ['secret sentence'],
			embeddings: { float: [[0.1, 0.2]] },
			meta: { billed_units: { input_tokens: 3 } },
		});
		const result = await cohereEndpointsNested.embed.create(
			ctx as never,
			embedArgs,
		);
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
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/v2/embed',
		});
	});

	it('reranks without returning the documents, reporting search units', async () => {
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
		expect(result).toEqual({
			id: 'rr_1',
			search_units: 1,
			results: [{ index: 1, score: 0.9 }],
		});
		expect(JSON.stringify(result)).not.toContain('secret page');
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/v2/rerank',
		});
	});

	it('keeps a valid empty ranking', async () => {
		mockRequest.mockResolvedValue({ id: 'rr_2', results: [] });
		await expect(
			cohereEndpointsNested.rerank.create(ctx as never, {
				model: 'rerank-v3.5',
				query: 'hello',
				documents: ['a'],
			}),
		).resolves.toEqual({ id: 'rr_2', results: [] });
	});

	it.each([
		['an empty body', {}],
		['no body', undefined],
		['a non-numeric vector', { embeddings: { float: [[0.1, 'x']] } }],
		['missing vectors', { embeddings: {} }],
	])('rejects an embed reply with %s', async (_label, reply) => {
		mockRequest.mockResolvedValue(reply);
		await expect(
			cohereEndpointsNested.embed.create(ctx as never, embedArgs),
		).rejects.toThrow(/unexpected embed response/);
	});

	it('rejects an embed reply whose vectors do not line up with the texts', async () => {
		mockRequest.mockResolvedValue({ embeddings: { float: [] } });
		await expect(
			cohereEndpointsNested.embed.create(ctx as never, embedArgs),
		).rejects.toThrow(/0 vectors for 1 texts/);
	});

	it.each([
		['an empty body', {}],
		['a row without a score', { results: [{ index: 0 }] }],
	])('rejects a rerank reply with %s', async (_label, reply) => {
		mockRequest.mockResolvedValue(reply);
		await expect(
			cohereEndpointsNested.rerank.create(ctx as never, {
				model: 'rerank-v3.5',
				query: 'hello',
				documents: ['a'],
			}),
		).rejects.toThrow(/unexpected rerank response/);
	});

	it("keeps Cohere's reason on a failed call, as an ApiError with its status", async () => {
		mockRequest.mockRejectedValue(
			apiError(404, {
				id: 'x',
				message:
					"model 'nope' not found, make sure the correct model ID was used",
			}),
		);
		const failure = cohereEndpointsNested.embed
			.create(ctx as never, embedArgs)
			.catch((error: unknown) => error);
		const error = await failure;
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({
			status: 404,
			retryAfter: 7,
			body: {
				message:
					"model 'nope' not found, make sure the correct model ID was used",
			},
		});
		expect((error as Error).message).toBe(
			"Cohere HTTP 404: model 'nope' not found, make sure the correct model ID was used",
		);
	});

	it('scrubs the key from an echoed error message', async () => {
		mockRequest.mockRejectedValue(
			apiError(401, { message: 'invalid api token test-key' }),
		);
		const error = await cohereEndpointsNested.embed
			.create(ctx as never, embedArgs)
			.catch((e: unknown) => e);
		expect(JSON.stringify(error)).not.toContain('test-key');
		expect((error as Error).message).not.toContain('test-key');
	});

	it('refuses a key with a control character without quoting it', async () => {
		const error = await cohereEndpointsNested.embed
			.create({ key: 'abc\ndef' } as never, embedArgs)
			.catch((e: unknown) => e);
		expect((error as Error).message).toMatch(/control character/);
		expect((error as Error).message).not.toContain('abc');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it("retries a plain 429 in core's loop but not a spent monthly allowance", async () => {
		mockRequest.mockResolvedValue({ embeddings: { float: [[0.1]] } });
		await cohereEndpointsNested.embed.create(ctx as never, embedArgs);
		const config = mockRequest.mock.calls[0]?.[2]?.rateLimitConfig;
		expect(config?.maxRetries).toBe(3);
		const isRetryable = config?.isRateLimitError;
		expect(isRetryable?.(429, { message: 'too many requests' })).toBe(true);
		expect(
			isRetryable?.(429, {
				message:
					'You are using a Trial key, which is limited to 1000 API calls / month.',
			}),
		).toBe(false);
		expect(isRetryable?.(500, {})).toBe(false);
	});
});
