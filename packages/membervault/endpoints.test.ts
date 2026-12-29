import { ApiError, request } from 'corsair/http';
import { membervault } from '.';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;

function ctx() {
	return { key: 'test-key', options: { account: 'ada' } } as never;
}

function calls() {
	const plugin = membervault({ key: 'test-key' });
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

describe('membervault endpoints', () => {
	it('lists courses for the site host', async () => {
		mockRequest.mockResolvedValue([
			{ id: 3, title: 'Intro', students: ['secret@example.com'] },
		]);
		const result = await calls().courses.list(ctx(), {});
		expect(result).toEqual({ courses: [{ id: '3', name: 'Intro' }] });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://ada.mvsite.app',
			HEADERS: { Accept: 'application/json' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'GET',
			url: '/api/get_courses',
		});
		expect(options?.query).toEqual({ apikey: 'test-key' });
		expect(options?.body).toBeUndefined();
	});
	it('adds a user with course_id in the query', async () => {
		mockRequest.mockResolvedValue({ status: 'ok', email: 'ada@example.com' });
		const result = await calls().users.add(ctx(), {
			email: 'ada@example.com',
			course_id: -1,
			first_name: 'Ada',
		});
		expect(result).toEqual({ ok: true });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://ada.mvsite.app',
			HEADERS: { Accept: 'application/json' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'GET',
			url: '/api/add_user',
		});
		expect(options?.query).toEqual({
			apikey: 'test-key',
			email: 'ada@example.com',
			course_id: '-1',
			first_name: 'Ada',
		});
		expect(options?.body).toBeUndefined();
	});
	it('removes a user from one course', async () => {
		mockRequest.mockResolvedValue({ status: 'ok' });
		const result = await calls().users.remove(ctx(), {
			email: 'ada@example.com',
			course_id: 4,
		});
		expect(result).toEqual({ ok: true });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://ada.mvsite.app',
			HEADERS: { Accept: 'application/json' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'GET',
			url: '/api/remove_user',
		});
		expect(options?.query).toEqual({
			apikey: 'test-key',
			email: 'ada@example.com',
			course_id: '4',
		});
		expect(options?.body).toBeUndefined();
	});
	it('deletes a user', async () => {
		mockRequest.mockResolvedValue({ status: 'ok' });
		const result = await calls().users.delete(ctx(), {
			email: 'ada@example.com',
		});
		expect(result).toEqual({ ok: true });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://ada.mvsite.app',
			HEADERS: { Accept: 'application/json' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'GET',
			url: '/api/delete_user',
		});
		expect(options?.query).toEqual({
			apikey: 'test-key',
			email: 'ada@example.com',
		});
		expect(options?.body).toBeUndefined();
	});

	it('rejects a site label that is not a single hostname label', async () => {
		await expect(
			calls().courses.list(
				{ key: 'test-key', options: { account: 'evil.example' } } as never,
				{},
			),
		).rejects.toThrow('invalid account');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('strips secrets from api errors', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'GET',
					url: 'https://example.test/path?apikey=test-key',
				},
				{
					url: 'https://example.test/path',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { message: 'bad key test-key' },
				},
				'nope',
			),
		);
		const error = await calls()
			.courses.list(ctx(), {})
			.then(
				() => {
					throw new Error('expected an api error');
				},
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.message).toBe('MemberVault HTTP 401');
		expect(api.url).toBe('');
		expect(api.body).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain('test-key');
	});
});
