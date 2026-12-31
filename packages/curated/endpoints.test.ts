import { ApiError, request } from 'corsair/http';
import { curated } from '.';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;

function ctx() {
	return { key: 'test-key', options: {} } as never;
}

function calls() {
	const plugin = curated({ key: 'test-key' });
	if (!plugin.endpoints) throw new Error('missing endpoints');
	return plugin.endpoints;
}

function sent() {
	return {
		config: mockRequest.mock.calls[0]?.[0],
		options: mockRequest.mock.calls[0]?.[1],
	};
}

beforeEach(() => {
	mockRequest.mockReset();
});

describe('curated endpoints', () => {
	it('lists publications with the token header', async () => {
		mockRequest.mockResolvedValue([
			{ id: 6335, name: 'GIF Highlight Reel', key: 'gifs' },
		]);
		const result = await calls().publications.list(ctx(), {});
		expect(result).toEqual({
			publications: [{ id: '6335', name: 'GIF Highlight Reel', key: 'gifs' }],
		});
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://api.curated.co',
			HEADERS: {
				Accept: 'application/json',
				Authorization: 'Token token="test-key"',
			},
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'GET',
			url: '/api/v3/publications',
		});
	});

	it('lists issue titles and drops summaries', async () => {
		mockRequest.mockResolvedValue({
			page: 1,
			total_pages: 2,
			total_results: 3,
			data: [
				{
					number: 12,
					title: 'Weekly',
					summary: 'long copy',
					url: 'https://example.com/12',
				},
			],
		});
		const result = await calls().issues.list(ctx(), {
			publication_id: '6335',
			state: 'published',
		});
		expect(result.issues).toEqual([
			{ number: '12', title: 'Weekly', url: 'https://example.com/12' },
		]);
		expect(sent().options).toMatchObject({
			method: 'GET',
			url: '/api/v3/publications/6335/issues',
			query: { state: 'published' },
		});
	});

	it('creates a draft at the documented trailing slash', async () => {
		mockRequest.mockResolvedValue({ id: 9, title: 'Draft' });
		const result = await calls().issues.create(ctx(), {
			publication_id: '6335',
		});
		expect(result).toEqual({ id: '9', title: 'Draft' });
		expect(sent().options).toMatchObject({
			method: 'POST',
			url: '/api/v3/publications/6335/issues/',
		});
	});

	it('lists category codes', async () => {
		mockRequest.mockResolvedValue([
			{ code: 'news', name: 'News', sponsored: false, limit: null },
		]);
		const result = await calls().categories.list(ctx(), {
			publication_id: '6335',
		});
		expect(result).toEqual({
			categories: [{ code: 'news', name: 'News', sponsored: false }],
		});
	});

	it('lists subscriber emails only', async () => {
		mockRequest.mockResolvedValue({
			data: [{ id: 4, email: 'reader@example.com', name: 'Ada' }],
		});
		const result = await calls().subscribers.list(ctx(), {
			publication_id: '6335',
			per_page: 50,
		});
		expect(result).toEqual({
			subscribers: [{ id: '4', email: 'reader@example.com' }],
		});
		expect(sent().options?.query).toEqual({ per_page: '50' });
	});

	it('collects a link from query parameters', async () => {
		mockRequest.mockResolvedValue({
			id: 8,
			url: 'https://example.com/article',
			description: '<p>secret</p>',
		});
		const result = await calls().links.create(ctx(), {
			publication_id: '6335',
			url: 'https://example.com/article',
			title: 'Article',
		});
		expect(result).toEqual({ id: '8', url: 'https://example.com/article' });
		expect(sent().options).toMatchObject({
			method: 'POST',
			url: '/api/v3/publications/6335/links',
			query: { url: 'https://example.com/article', title: 'Article' },
		});
		expect(sent().options?.body).toBeUndefined();
	});

	it('rejects a bad publication id', async () => {
		await expect(
			calls().categories.list(ctx(), { publication_id: '../x' }),
		).rejects.toThrow('invalid publication_id');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	function notFound() {
		const url = 'https://api.curated.co/api/v3/publications';
		return new ApiError(
			{ method: 'GET', url },
			{
				url,
				ok: false,
				status: 404,
				statusText: 'Not Found',
				body: { error_message: 'Record not found' },
			},
			'Not Found',
		);
	}

	it('says the key is wrong when the list of publications is not found', async () => {
		mockRequest.mockRejectedValue(notFound());
		await expect(calls().publications.list(ctx(), {})).rejects.toMatchObject({
			status: 404,
			body: {
				error: { message: 'Invalid API key, Curated has no account for it' },
			},
		});
	});

	it('does not blame the key alone when a publication is not found', async () => {
		mockRequest.mockRejectedValue(notFound());
		await expect(
			calls().categories.list(ctx(), { publication_id: '1' }),
		).rejects.toMatchObject({
			status: 404,
			body: {
				error: {
					message:
						'Record not found. Check the publication ID, and that the API key is right',
				},
			},
		});
	});

	it('strips secrets from api errors', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'GET',
					url: 'https://api.curated.co/api/v3/publications?token=test-key',
				},
				{
					url: 'https://api.curated.co/api/v3/publications',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { message: 'bad key test-key' },
				},
				'nope',
			),
		);
		const error = await calls()
			.publications.list(ctx(), {})
			.then(
				() => {
					throw new Error('expected an api error');
				},
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.message).toBe('Curated HTTP 401');
		expect(api.url).toBe('');
		expect(api.body).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain('test-key');
	});
});
