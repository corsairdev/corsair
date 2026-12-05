import { ApiError, request } from 'corsair/http';
import { serperEndpointsNested } from './endpoints';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = jest.mocked(request);
const ctx = { key: 'test-key' };

const calls: Array<[keyof typeof serperEndpointsNested, string]> = [
	['web', '/search'],
	['images', '/images'],
	['videos', '/videos'],
	['places', '/places'],
	['maps', '/maps'],
	['news', '/news'],
	['shopping', '/shopping'],
	['scholar', '/scholar'],
	['autocomplete', '/autocomplete'],
];

describe('serper endpoints', () => {
	beforeEach(() => mockRequest.mockReset());

	it.each(calls)(
		'%s posts the query and returns titles',
		async (group, path) => {
			mockRequest.mockResolvedValue({
				credits: 1,
				knowledgeGraph: { title: 'Google', website: 'https://google.com' },
				organic: [
					{ title: 'Hello', link: 'https://example.com', snippet: 'A page' },
				],
				images: [{ title: 'Pic', imageUrl: 'https://example.com/a.jpg' }],
				suggestions: ['hello world'],
			});
			const result = await serperEndpointsNested[group].search(ctx as never, {
				q: 'hello',
				gl: undefined,
			});
			expect(result.credits).toBe(1);
			expect(result.results).toEqual([
				{ title: 'Google', link: 'https://google.com' },
				{ title: 'Hello', link: 'https://example.com', snippet: 'A page' },
				{ title: 'Pic', link: 'https://example.com/a.jpg' },
				{ title: 'hello world' },
			]);
			expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
				Accept: 'application/json',
				'X-API-KEY': 'test-key',
			});
			expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
			expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
				method: 'POST',
				url: path,
				body: { q: 'hello' },
			});
		},
	);

	it('strips the provider body from a failed call', async () => {
		const error = new ApiError(
			{ method: 'POST', url: 'https://google.serper.dev/search' },
			{
				url: 'https://google.serper.dev/search',
				ok: false,
				status: 401,
				statusText: 'Unauthorized',
				body: { message: 'bad key', q: 'secret' },
			},
			'bad',
		);
		mockRequest.mockRejectedValue(error);
		await expect(
			serperEndpointsNested.web.search(ctx as never, { q: 'hello' }),
		).rejects.toMatchObject({
			status: 401,
			body: undefined,
			url: '',
		});
	});
});
