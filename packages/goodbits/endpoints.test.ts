import { ApiError, request } from 'corsair/http';
import { goodbits, goodbitsEndpointMeta } from '.';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;

function ctx() {
	return { key: 'test-token', options: {} } as never;
}

function calls() {
	const plugin = goodbits({ key: 'test-token' });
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

describe('goodbits endpoints', () => {
	it('reads the newsletter with the raw token', async () => {
		mockRequest.mockResolvedValue({
			newsletter: { id: 1234, name: 'Weekly' },
		});
		const result = await calls().newsletter.get(ctx(), {});
		expect(result).toEqual({ id: '1234', name: 'Weekly' });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://app.goodbits.io',
			HEADERS: { Accept: 'application/json', Authorization: 'test-token' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'GET',
			url: '/api/v1/newsletter',
		});
	});

	it('creates a subscriber and returns the email', async () => {
		mockRequest.mockResolvedValue({
			subscriber: { email: 'reader@example.com', first_name: 'Ada' },
		});
		const result = await calls().subscribers.create(ctx(), {
			email: 'reader@example.com',
			first_name: 'Ada',
		});
		expect(result).toEqual({
			email: 'reader@example.com',
			first_name: 'Ada',
		});
		expect(sent().options).toMatchObject({
			method: 'POST',
			url: '/api/v1/subscribers',
			body: { subscriber: { email: 'reader@example.com', first_name: 'Ada' } },
		});
	});

	it('updates status by email', async () => {
		mockRequest.mockResolvedValue({
			subscriber: { email: 'reader@example.com', status: 'unsubscribed' },
		});
		const result = await calls().subscribers.update(ctx(), {
			email: 'reader@example.com',
			status: 'unsubscribed',
		});
		expect(result).toEqual({
			email: 'reader@example.com',
			status: 'unsubscribed',
		});
		expect(sent().options).toMatchObject({
			method: 'PUT',
			url: '/api/v1/subscribers/reader%40example.com',
		});
	});

	it('creates a link and drops the html description', async () => {
		mockRequest.mockResolvedValue({
			link: {
				id: 9,
				url: 'https://example.com/article',
				title: 'Article',
				description: '<p>secret</p>',
			},
		});
		const result = await calls().links.create(ctx(), {
			url: 'https://example.com/article',
			title: 'Article',
		});
		expect(result).toEqual({
			id: '9',
			url: 'https://example.com/article',
			title: 'Article',
		});
	});

	it('rejects a bad email before calling the api', async () => {
		await expect(
			calls().subscribers.delete(ctx(), { email: 'not-an-email' }),
		).rejects.toThrow('invalid email');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('strips secrets from api errors', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'GET',
					url: 'https://app.goodbits.io/api/v1/newsletter?token=test-token',
				},
				{
					url: 'https://app.goodbits.io/api/v1/newsletter',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { errors: 'bad token test-token' },
				},
				'nope',
			),
		);
		const error = await calls()
			.newsletter.get(ctx(), {})
			.then(
				() => {
					throw new Error('expected an api error');
				},
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(401);
		expect(api.message).toBe('Goodbits HTTP 401');
		expect(api.url).toBe('');
		expect(api.body).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain('test-token');
	});

	it('drops the subscriber email from api errors', async () => {
		const url = 'https://app.goodbits.io/api/v1/subscribers/jane%40example.org';
		mockRequest.mockRejectedValue(
			new ApiError(
				{ method: 'DELETE', url },
				{ url, ok: false, status: 404, statusText: 'Not Found', body: {} },
				'missing',
			),
		);
		const error = (await calls()
			.subscribers.delete(ctx(), { email: 'jane@example.org' })
			.catch((caught: unknown) => caught)) as ApiError;
		expect(error.status).toBe(404);
		expect(error.request.url).toBe(
			'https://app.goodbits.io/api/v1/subscribers/{email}',
		);
		expect(JSON.stringify(error)).not.toContain('jane');
	});
});

describe('goodbits risk levels', () => {
	it('marks status changes and deletes destructive', () => {
		expect(goodbitsEndpointMeta['subscribers.update'].riskLevel).toBe(
			'destructive',
		);
		expect(goodbitsEndpointMeta['subscribers.delete'].riskLevel).toBe(
			'destructive',
		);
	});
});
