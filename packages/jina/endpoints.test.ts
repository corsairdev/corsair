import { ApiError, request } from 'corsair/http';
import { jinaEndpointsNested as jina } from './endpoints';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = jest.mocked(request);
// Endpoints read only `ctx.key`; a full JinaContext needs a database and the
// binder, so the tests pass just the key and cast it at the call.
const ctx = { key: 'test-key' } as never;

// `unknown` because an error body is whatever JSON the provider sent; the
// `.catch((e: unknown) => e)` calls below hold whatever value was thrown.
function apiError(status: number, body: unknown): ApiError {
	return new ApiError(
		{ method: 'POST', url: 'https://r.jina.ai/' },
		{ url: 'https://r.jina.ai/', ok: false, status, statusText: 'Error', body },
		'failed',
		{ retryAfter: 7 },
	);
}

const readerReply = {
	code: 200,
	status: 20000,
	data: {
		title: 'Example',
		url: 'https://example.com/',
		content: 'Hello',
		usage: { tokens: 1451 },
	},
	meta: { usage: { tokens: 1451 } },
};

describe('jina endpoints', () => {
	beforeEach(() => mockRequest.mockReset());

	it('reads a page and reports the tokens Jina billed', async () => {
		mockRequest.mockResolvedValue(readerReply);
		await expect(
			jina.reader.read(ctx, { url: 'https://example.com' }),
		).resolves.toEqual({
			title: 'Example',
			url: 'https://example.com/',
			content: 'Hello',
			tokens: 1451,
		});
		expect(mockRequest.mock.calls[0]?.[0]).toMatchObject({
			BASE: 'https://r.jina.ai',
			HEADERS: { Authorization: 'Bearer test-key' },
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/',
			body: { url: 'https://example.com' },
		});
	});

	it('searches, reporting the tokens for the whole search', async () => {
		mockRequest.mockResolvedValue({
			code: 200,
			data: [
				{
					title: 'Corsair',
					url: 'https://corsair.dev/',
					description: 'MCP gateway',
					date: 'Nov 23, 2026',
					content: 'page text',
					usage: { tokens: 1112 },
				},
			],
			meta: { usage: { tokens: 49012 } },
		});
		const result = await jina.search.search(ctx, { q: 'corsair' });
		expect(result).toEqual({
			results: [
				{
					title: 'Corsair',
					url: 'https://corsair.dev/',
					description: 'MCP gateway',
					date: 'Nov 23, 2026',
					content: 'page text',
				},
			],
			tokens: 49012,
		});
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).not.toHaveProperty(
			'X-Respond-With',
		);
	});

	it('asks for no page text when content is false', async () => {
		mockRequest.mockResolvedValue({
			data: [{ title: 'Corsair', url: 'https://corsair.dev/', content: '' }],
			meta: { usage: { tokens: 10000 } },
		});
		const result = await jina.search.search(ctx, {
			q: 'corsair',
			content: false,
		});
		expect(result.results[0]).toEqual({
			title: 'Corsair',
			url: 'https://corsair.dev/',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toMatchObject({
			'X-Respond-With': 'no-content',
		});
		// The switch is a header, not part of the query Jina sees.
		expect(mockRequest.mock.calls[0]?.[1]?.body).toEqual({ q: 'corsair' });
	});

	it('embeds text', async () => {
		mockRequest.mockResolvedValue({
			model: 'jina-embeddings-v3',
			data: [{ object: 'embedding', embedding: [0.1, 0.2], index: 0 }],
			usage: { total_tokens: 3 },
		});
		await expect(
			jina.embeddings.create(ctx, {
				model: 'jina-embeddings-v3',
				input: 'hi',
			}),
		).resolves.toEqual({
			model: 'jina-embeddings-v3',
			tokens: 3,
			embeddings: [[0.1, 0.2]],
		});
	});

	it('accepts v4 dimensions up to 2048', async () => {
		mockRequest.mockResolvedValue({
			data: [{ embedding: [0.1], index: 0 }],
		});
		await expect(
			jina.embeddings.create(ctx, {
				model: 'jina-embeddings-v4',
				input: 'hi',
				dimensions: 2048,
			}),
		).resolves.toMatchObject({ embeddings: [[0.1]] });
	});

	it('reranks without returning the documents', async () => {
		mockRequest.mockResolvedValue({
			model: 'jina-reranker-v2-base-multilingual',
			results: [{ index: 1, relevance_score: 0.7, document: 'secret page' }],
			usage: { total_tokens: 12 },
		});
		const result = await jina.rerank.create(ctx, {
			model: 'jina-reranker-v2-base-multilingual',
			query: 'q',
			documents: ['a', 'secret page'],
		});
		expect(result).toEqual({ tokens: 12, results: [{ index: 1, score: 0.7 }] });
	});

	it('lists and gets models', async () => {
		mockRequest.mockResolvedValue({
			data: [{ id: 'jina-ai/jina-embeddings-v3' }],
		});
		await expect(jina.models.list(ctx, {})).resolves.toEqual({
			models: [{ id: 'jina-ai/jina-embeddings-v3' }],
		});
		mockRequest.mockResolvedValue({ id: 'jina-ai/jina-embeddings-v3' });
		await expect(
			jina.models.get(ctx, { model_id: 'jina-embeddings-v3' }),
		).resolves.toEqual({ id: 'jina-ai/jina-embeddings-v3' });
		expect(mockRequest.mock.calls[1]?.[1]).toMatchObject({
			method: 'GET',
			url: '/v1/models/jina-embeddings-v3',
		});
	});

	it('rejects a model id that is a path', async () => {
		await expect(
			jina.models.get(ctx, { model_id: '../v1/keys' }),
		).rejects.toThrow(/Invalid model id/);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it.each([
		['reader', () => jina.reader.read(ctx, { url: 'https://example.com' }), {}],
		[
			'reader',
			() => jina.reader.read(ctx, { url: 'https://example.com' }),
			{ data: { title: 'x' } },
		],
		['search', () => jina.search.search(ctx, { q: 'x' }), {}],
		['search', () => jina.search.search(ctx, { q: 'x' }), { data: 'nope' }],
		[
			'embeddings',
			() => jina.embeddings.create(ctx, { model: 'm', input: 'x' }),
			{ data: [{ embedding: [0.1, 'x'], index: 0 }] },
		],
		[
			'rerank',
			() =>
				jina.rerank.create(ctx, { model: 'm', query: 'q', documents: ['a'] }),
			{ results: [{ index: 0 }] },
		],
		['models', () => jina.models.list(ctx, {}), undefined],
	])('rejects a malformed %s reply', async (what, call, reply) => {
		mockRequest.mockResolvedValue(reply);
		await expect(call()).rejects.toThrow(`unexpected ${what} response`);
	});

	it('keeps a valid empty search', async () => {
		mockRequest.mockResolvedValue({
			data: [],
			meta: { usage: { tokens: 10000 } },
		});
		await expect(jina.search.search(ctx, { q: 'x' })).resolves.toEqual({
			results: [],
			tokens: 10000,
		});
	});

	it("keeps Jina's reason on a failed call, as an ApiError with its status", async () => {
		mockRequest.mockRejectedValue(
			apiError(422, {
				data: null,
				code: 422,
				name: 'SubmittedDataMalformedError',
				message: "Domain 'nope.example' could not be resolved",
			}),
		);
		const error = await jina.reader
			.read(ctx, { url: 'https://nope.example' })
			.catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({
			status: 422,
			retryAfter: 7,
			body: { message: "Domain 'nope.example' could not be resolved" },
		});
		expect((error as Error).message).toBe(
			"Jina HTTP 422: Domain 'nope.example' could not be resolved",
		);
	});

	it('reads the `detail` of an embeddings error and scrubs the key', async () => {
		mockRequest.mockRejectedValue(
			apiError(401, { detail: 'Invalid API key test-key' }),
		);
		const error = await jina.embeddings
			.create(ctx, { model: 'm', input: 'x' })
			.catch((e: unknown) => e);
		expect((error as Error).message).toBe(
			'Jina HTTP 401: Invalid API key [redacted]',
		);
		expect(JSON.stringify(error)).not.toContain('test-key');
	});

	it('refuses a key with a control character without quoting it', async () => {
		const error = await jina.reader
			.read({ key: 'abc\ndef' } as never, { url: 'https://example.com' })
			.catch((e: unknown) => e);
		expect((error as Error).message).toMatch(/control character/);
		expect((error as Error).message).not.toContain('abc');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it("retries a plain 429 in core's loop but not a spent balance", async () => {
		mockRequest.mockResolvedValue(readerReply);
		await jina.reader.read(ctx, { url: 'https://example.com' });
		const config = mockRequest.mock.calls[0]?.[2]?.rateLimitConfig;
		expect(config?.maxRetries).toBe(3);
		expect(
			config?.isRateLimitError?.(429, { message: 'Too many requests' }),
		).toBe(true);
		expect(
			config?.isRateLimitError?.(429, { message: 'Insufficient balance' }),
		).toBe(false);
	});
});
