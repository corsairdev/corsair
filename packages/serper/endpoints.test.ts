import { ApiError, request } from 'corsair/http';
import { serperEndpointsNested as serper } from './endpoints';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = jest.mocked(request);
// Endpoints read only `ctx.key`; a full SerperContext needs a database and the
// binder, so the tests pass just the key and cast it once here.
const ctx = { key: 'test-key' } as never;

// `unknown` because an error body is whatever JSON the provider sent; the
// `.catch((e: unknown) => e)` calls below hold whatever value was thrown.
function apiError(status: number, body: unknown): ApiError {
	return new ApiError(
		{ method: 'POST', url: 'https://google.serper.dev/search' },
		{
			url: 'https://google.serper.dev/search',
			ok: false,
			status,
			statusText: 'Error',
			body,
		},
		'failed',
		{ retryAfter: 7 },
	);
}

const params = { searchParameters: { q: 'secret query', engine: 'google' } };

// Each search type's answer, shaped like Serper's live responses, and the
// rows the plugin should return for it.
const cases = [
	{
		op: 'web',
		path: '/search',
		reply: {
			...params,
			knowledgeGraph: { title: 'Corsair', website: 'https://corsair.dev' },
			organic: [
				{
					title: 'Corsair',
					link: 'https://corsair.dev/',
					snippet: 'MCP gateway',
					position: 1,
					sitelinks: [{ title: 'Docs' }],
				},
			],
			peopleAlsoAsk: [{ question: 'q?' }],
			credits: 1,
		},
		results: [
			{
				title: 'Corsair',
				link: 'https://corsair.dev',
				website: 'https://corsair.dev',
			},
			{
				title: 'Corsair',
				link: 'https://corsair.dev/',
				snippet: 'MCP gateway',
				position: 1,
			},
		],
	},
	{
		op: 'images',
		path: '/images',
		reply: {
			...params,
			images: [
				{
					title: 'Bridge',
					imageUrl: 'https://img.example/bridge.jpg',
					link: 'https://page.example/bridge',
					source: 'Example',
					position: 1,
					imageWidth: 800,
				},
			],
			credits: 1,
		},
		results: [
			{
				title: 'Bridge',
				link: 'https://page.example/bridge',
				imageUrl: 'https://img.example/bridge.jpg',
				source: 'Example',
				position: 1,
			},
		],
	},
	{
		op: 'videos',
		path: '/videos',
		reply: {
			...params,
			videos: [
				{
					title: 'Clip',
					link: 'https://video.example/1',
					snippet: 'A clip',
					date: '2 days ago',
					duration: '3:01',
					channel: 'Chan',
					source: 'YouTube',
				},
			],
			credits: 1,
		},
		results: [
			{
				title: 'Clip',
				link: 'https://video.example/1',
				snippet: 'A clip',
				date: '2 days ago',
				duration: '3:01',
				channel: 'Chan',
				source: 'YouTube',
			},
		],
	},
	{
		op: 'places',
		path: '/places',
		reply: {
			...params,
			places: [
				{
					title: 'Caffe Paradiso',
					address: '1 Main St',
					category: 'Coffee shop',
					rating: 4.6,
					ratingCount: 210,
					website: 'https://caffe.example',
					latitude: 40.7,
					longitude: -74,
					cid: '123',
				},
			],
			credits: 1,
		},
		results: [
			{
				title: 'Caffe Paradiso',
				link: 'https://caffe.example',
				website: 'https://caffe.example',
				address: '1 Main St',
				category: 'Coffee shop',
				rating: 4.6,
				ratingCount: 210,
				latitude: 40.7,
				longitude: -74,
			},
		],
	},
	{
		op: 'maps',
		path: '/maps',
		reply: {
			...params,
			ll: '@40.7,-74.0,14z',
			places: [
				{
					title: 'Roasters',
					description: 'Coffee roaster',
					phoneNumber: '+1 555 0100',
					rating: 4.8,
					latitude: 40.69,
					longitude: -73.97,
				},
			],
			credits: 3,
		},
		credits: 3,
		results: [
			{
				title: 'Roasters',
				snippet: 'Coffee roaster',
				phoneNumber: '+1 555 0100',
				rating: 4.8,
				latitude: 40.69,
				longitude: -73.97,
			},
		],
	},
	{
		op: 'news',
		path: '/news',
		reply: {
			...params,
			news: [
				{
					title: 'Headline',
					link: 'https://news.example/1',
					date: '1 hour ago',
					source: 'Example News',
					imageUrl: 'data:image/png;base64,x',
				},
			],
			credits: 1,
		},
		results: [
			{
				title: 'Headline',
				link: 'https://news.example/1',
				date: '1 hour ago',
				source: 'Example News',
				imageUrl: 'data:image/png;base64,x',
			},
		],
	},
	{
		op: 'shopping',
		path: '/shopping',
		reply: {
			...params,
			shopping: [
				{
					title: 'K70 keyboard',
					link: 'https://shop.example/k70',
					price: '$99.99',
					source: 'Shop',
					rating: 4.5,
					ratingCount: 1200,
					delivery: 'Free',
				},
			],
			credits: 2,
		},
		credits: 2,
		results: [
			{
				title: 'K70 keyboard',
				link: 'https://shop.example/k70',
				price: '$99.99',
				source: 'Shop',
				rating: 4.5,
				ratingCount: 1200,
			},
		],
	},
	{
		op: 'scholar',
		path: '/scholar',
		reply: {
			...params,
			organic: [
				{
					title: 'A paper',
					link: 'https://paper.example',
					publicationInfo: 'A Author - 2022',
					year: 2022,
					citedBy: 14,
				},
			],
			credits: 1,
		},
		results: [
			{
				title: 'A paper',
				link: 'https://paper.example',
				publicationInfo: 'A Author - 2022',
				year: 2022,
				citedBy: 14,
			},
		],
	},
	{
		op: 'autocomplete',
		path: '/autocomplete',
		reply: {
			...params,
			suggestions: [{ value: 'corsair keyboard' }],
			credits: 1,
		},
		results: [{ title: 'corsair keyboard' }],
	},
] as const;

describe('serper endpoints', () => {
	beforeEach(() => mockRequest.mockReset());

	it.each(cases)(
		'$op.search posts to $path and reads its own list',
		async (c) => {
			mockRequest.mockResolvedValue(c.reply);
			const result = await serper[c.op].search(ctx, { q: 'secret query' });
			expect(result).toEqual({
				credits: 'credits' in c ? c.credits : 1,
				results: c.results,
			});
			expect(JSON.stringify(result)).not.toContain('secret query');
			expect(mockRequest.mock.calls[0]?.[0]).toMatchObject({
				BASE: 'https://google.serper.dev',
				HEADERS: { 'X-API-KEY': 'test-key' },
			});
			expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
				method: 'POST',
				url: c.path,
				body: { q: 'secret query' },
			});
		},
	);

	it.each(cases)('$op.search keeps an empty answer empty', async (c) => {
		mockRequest.mockResolvedValue({ ...params, credits: 1 });
		await expect(serper[c.op].search(ctx, { q: 'x' })).resolves.toEqual({
			credits: 1,
			results: [],
		});
	});

	it.each([
		['no body', undefined],
		['null', null],
		['a body without searchParameters', { organic: [] }],
		['a list that is not an array', { ...params, organic: 42 }],
		['rows that are not objects', { ...params, organic: ['x'] }],
	])('rejects %s', async (_label, reply) => {
		mockRequest.mockResolvedValue(reply);
		await expect(serper.web.search(ctx, { q: 'x' })).rejects.toThrow(
			/unexpected/,
		);
	});

	it("keeps Serper's reason on a failed call, as an ApiError with its status", async () => {
		mockRequest.mockRejectedValue(
			apiError(400, { message: 'Not enough credits', statusCode: 400 }),
		);
		const error = await serper.web
			.search(ctx, { q: 'x' })
			.catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({
			status: 400,
			retryAfter: 7,
			body: { message: 'Not enough credits' },
		});
		expect((error as Error).message).toBe(
			'Serper HTTP 400: Not enough credits',
		);
	});

	it('scrubs the key from an echoed error message', async () => {
		mockRequest.mockRejectedValue(
			apiError(403, { message: 'bad key test-key' }),
		);
		const error = await serper.web
			.search(ctx, { q: 'x' })
			.catch((e: unknown) => e);
		expect(JSON.stringify(error)).not.toContain('test-key');
		expect((error as Error).message).not.toContain('test-key');
	});

	it('refuses a key with a control character without quoting it', async () => {
		const error = await serper.web
			.search({ key: 'abc\ndef' } as never, { q: 'x' })
			.catch((e: unknown) => e);
		expect((error as Error).message).toMatch(/control character/);
		expect((error as Error).message).not.toContain('abc');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it("retries a plain 429 in core's loop but not when credits run out", async () => {
		mockRequest.mockResolvedValue({ ...params, organic: [] });
		await serper.web.search(ctx, { q: 'x' });
		const config = mockRequest.mock.calls[0]?.[2]?.rateLimitConfig;
		expect(config?.maxRetries).toBe(3);
		expect(
			config?.isRateLimitError?.(429, { message: 'Too many requests' }),
		).toBe(true);
		expect(
			config?.isRateLimitError?.(429, { message: 'Not enough credits' }),
		).toBe(false);
	});
});
