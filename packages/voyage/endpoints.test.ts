import { ApiError, request } from 'corsair/http';
import { voyageEndpointsNested } from './endpoints';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = jest.mocked(request);
// Endpoints read only `ctx.key`; a full VoyageContext needs a database and the
// binder, so the tests pass just the key and cast it at the call.
const ctx = { key: 'test-key' };

// `unknown` because an error body is whatever JSON the provider sent; the
// `.catch((e: unknown) => e)` calls below hold whatever value was thrown.
function apiError(status: number, body: unknown): ApiError {
	return new ApiError(
		{ method: 'POST', url: 'https://api.voyageai.com/v1/embeddings' },
		{
			url: 'https://api.voyageai.com/v1/embeddings',
			ok: false,
			status,
			statusText: 'Error',
			body,
		},
		'failed',
		{ retryAfter: 7 },
	);
}

const embedArgs = { model: 'voyage-3.5', input: 'secret sentence' };
const rerankArgs = {
	model: 'rerank-2.5',
	query: 'hello',
	documents: ['secret page', 'b'],
};

describe('voyage endpoints', () => {
	beforeEach(() => mockRequest.mockReset());

	it('embeds text and drops the echoed input', async () => {
		mockRequest.mockResolvedValue({
			object: 'list',
			model: 'voyage-3.5',
			usage: { total_tokens: 2 },
			data: [{ object: 'embedding', embedding: [0.1, 0.2], index: 0 }],
		});
		const result = await voyageEndpointsNested.embed.create(
			ctx as never,
			embedArgs,
		);
		expect(result).toEqual({
			model: 'voyage-3.5',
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
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/v1/embeddings',
		});
	});

	it('reranks without returning the documents', async () => {
		mockRequest.mockResolvedValue({
			object: 'list',
			model: 'rerank-2.5',
			usage: { total_tokens: 33 },
			data: [{ index: 0, relevance_score: 0.9, document: 'secret page' }],
		});
		const result = await voyageEndpointsNested.rerank.create(
			ctx as never,
			rerankArgs,
		);
		expect(result).toEqual({
			model: 'rerank-2.5',
			tokens: 33,
			results: [{ index: 0, score: 0.9 }],
		});
		expect(JSON.stringify(result)).not.toContain('secret page');
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({ url: '/v1/rerank' });
	});

	it('keeps a valid empty ranking', async () => {
		mockRequest.mockResolvedValue({ data: [], usage: { total_tokens: 0 } });
		await expect(
			voyageEndpointsNested.rerank.create(ctx as never, rerankArgs),
		).resolves.toEqual({ tokens: 0, results: [] });
	});

	it.each([
		['an empty body', {}],
		['no body', undefined],
		['a non-numeric vector', { data: [{ embedding: [0.1, 'x'], index: 0 }] }],
		['a vector that is not an array', { data: [{ embedding: 'x', index: 0 }] }],
	])('rejects an embed reply with %s', async (_label, reply) => {
		mockRequest.mockResolvedValue(reply);
		await expect(
			voyageEndpointsNested.embed.create(ctx as never, embedArgs),
		).rejects.toThrow(/unexpected embed response/);
	});

	it('rejects an embed reply with no vector for the input', async () => {
		mockRequest.mockResolvedValue({ data: [] });
		await expect(
			voyageEndpointsNested.embed.create(ctx as never, embedArgs),
		).rejects.toThrow(/0 vectors for 1 input/);
	});

	it.each([
		['an empty body', {}],
		['a row without a score', { data: [{ index: 0 }] }],
	])('rejects a rerank reply with %s', async (_label, reply) => {
		mockRequest.mockResolvedValue(reply);
		await expect(
			voyageEndpointsNested.rerank.create(ctx as never, rerankArgs),
		).rejects.toThrow(/unexpected rerank response/);
	});

	it("keeps Voyage's reason on a failed call, as an ApiError with its status", async () => {
		mockRequest.mockRejectedValue(
			apiError(400, { detail: 'Model nope is not supported.' }),
		);
		const error = await voyageEndpointsNested.embed
			.create(ctx as never, embedArgs)
			.catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({
			status: 400,
			retryAfter: 7,
			body: { message: 'Model nope is not supported.' },
		});
		expect((error as Error).message).toBe(
			'Voyage HTTP 400: Model nope is not supported.',
		);
	});

	it('scrubs the key from an echoed error message', async () => {
		mockRequest.mockRejectedValue(
			apiError(401, { detail: 'invalid key test-key' }),
		);
		const error = await voyageEndpointsNested.embed
			.create(ctx as never, embedArgs)
			.catch((e: unknown) => e);
		expect(JSON.stringify(error)).not.toContain('test-key');
		expect((error as Error).message).not.toContain('test-key');
	});

	it('refuses a key with a control character without quoting it', async () => {
		const error = await voyageEndpointsNested.embed
			.create({ key: 'abc\ndef' } as never, embedArgs)
			.catch((e: unknown) => e);
		expect((error as Error).message).toMatch(/control character/);
		expect((error as Error).message).not.toContain('abc');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it("retries a plain 429 in core's loop but not a spent allowance", async () => {
		mockRequest.mockResolvedValue({ data: [{ embedding: [0.1], index: 0 }] });
		await voyageEndpointsNested.embed.create(ctx as never, embedArgs);
		const config = mockRequest.mock.calls[0]?.[2]?.rateLimitConfig;
		expect(config?.maxRetries).toBe(3);
		const isRetryable = config?.isRateLimitError;
		expect(isRetryable?.(429, { detail: 'Rate limit exceeded' })).toBe(true);
		expect(
			isRetryable?.(429, { detail: 'Monthly token quota exhausted' }),
		).toBe(false);
	});
});
