import { ApiError, request } from 'corsair/http';
import { callerapi } from '.';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;

function ctx() {
	return { key: 'test-key', options: {} } as never;
}

function calls() {
	const plugin = callerapi({ key: 'test-key' });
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

describe('callerapi endpoints', () => {
	it('looks up a number and drops complaint text', async () => {
		mockRequest.mockResolvedValue({
			status: 'success',
			data: {
				entity_type: 'BUSINESS',
				is_spam: false,
				reputation: 'VERIFIED',
				spam_score: 0,
				phone: '+18883578668',
				business_info: {
					business_name: 'CallerAPI LC',
					city: 'Casper',
				},
				complaints: [{ comment: 'secret complaint' }],
			},
		});
		const result = await calls().phones.lookup(ctx(), {
			phone: '+18883578668',
		});
		expect(result).toEqual({
			entity_type: 'BUSINESS',
			is_spam: false,
			reputation: 'VERIFIED',
			spam_score: 0,
			business_name: 'CallerAPI LC',
		});
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://api.callerapi.com',
			HEADERS: { Accept: 'application/json', 'x-auth': 'test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'GET',
			url: '/api/lookup/%2B18883578668',
			query: { hlr: 'false' },
		});
	});

	it('returns email and status without credits', async () => {
		mockRequest.mockResolvedValue({
			credits_left: 10,
			credits_spent: 2,
			email: 'owner@example.com',
			status: 'success',
		});
		const result = await calls().account.get(ctx(), {});
		expect(result).toEqual({ email: 'owner@example.com', status: 'success' });
		expect(sent().options).toMatchObject({ method: 'GET', url: '/api/me' });
	});

	it('lists subscriptions without urls', async () => {
		mockRequest.mockResolvedValue({
			status: 'success',
			data: [
				{
					id: 'sub-1',
					url: 'https://hooks.example/secret',
					active: true,
				},
			],
		});
		const result = await calls().reports.list(ctx(), {});
		expect(result).toEqual({
			subscriptions: [{ id: 'sub-1', active: true }],
		});
	});

	it('subscribes an https url and does not echo it', async () => {
		mockRequest.mockResolvedValue({ status: 'success' });
		const result = await calls().reports.subscribe(ctx(), {
			url: 'https://example.com/hooks/complaints',
		});
		expect(result).toEqual({ ok: true });
		expect(sent().options).toMatchObject({
			method: 'POST',
			url: '/api/webhooks/complaints/subscribe',
			body: { url: 'https://example.com/hooks/complaints' },
			mediaType: 'application/json',
		});
	});

	it('rejects a webhook url with userinfo', async () => {
		await expect(
			calls().reports.test(ctx(), {
				url: 'https://user:pass@example.com/hook',
			}),
		).rejects.toThrow('url is invalid');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('unsubscribes with delete', async () => {
		mockRequest.mockResolvedValue({ status: 'success' });
		await calls().reports.unsubscribe(ctx(), {
			url: 'https://example.com/hooks/complaints',
		});
		expect(sent().options).toMatchObject({
			method: 'DELETE',
			url: '/api/webhooks/complaints/subscribe',
		});
	});

	it('dispatches without a body', async () => {
		mockRequest.mockResolvedValue({ status: 'success' });
		await calls().reports.dispatch(ctx(), {});
		expect(sent().options).toMatchObject({
			method: 'POST',
			url: '/api/webhooks/complaints/dispatch',
		});
		expect(sent().options?.body).toBeUndefined();
	});

	it('rejects a short phone number', async () => {
		await expect(
			calls().phones.lookup(ctx(), { phone: '123' }),
		).rejects.toThrow('phone is invalid');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('strips the key from api errors', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'GET',
					url: 'https://api.callerapi.com/api/me',
					headers: { 'x-auth': 'test-key' },
				},
				{
					url: 'https://api.callerapi.com/api/me',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { error: 'bad key test-key' },
				},
				'nope',
			),
		);
		const error = await calls()
			.account.get(ctx(), {})
			.then(
				() => {
					throw new Error('expected an api error');
				},
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.message).toBe('CallerAPI HTTP 401');
		expect(api.url).toBe('');
		expect(api.body).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain('test-key');
	});
	it('keeps the phone number out of lookup errors', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'GET',
					url: 'https://api.callerapi.com/api/lookup/%2B18883578668?hlr=false',
				},
				{
					url: 'https://api.callerapi.com/api/lookup/%2B18883578668',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: undefined,
				},
				'nope',
			),
		);
		const error = await calls()
			.phones.lookup(ctx(), { phone: '+18883578668' })
			.then(
				() => {
					throw new Error('expected an api error');
				},
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).request.url).toBe(
			'https://api.callerapi.com/api/lookup/{phone}',
		);
		expect(JSON.stringify(error)).not.toContain('18883578668');
	});

	it('rejects a lookup body without data', async () => {
		mockRequest.mockResolvedValue(undefined);
		await expect(
			calls().phones.lookup(ctx(), { phone: '+18883578668' }),
		).rejects.toThrow('unexpected response');
	});

	it('rejects a subscription list with a malformed row', async () => {
		mockRequest.mockResolvedValue({ status: 'success', data: [{ id: 7 }] });
		await expect(calls().reports.list(ctx(), {})).rejects.toThrow(
			'unexpected response',
		);
	});

	it('keeps an empty subscription list', async () => {
		mockRequest.mockResolvedValue({ status: 'success', data: [] });
		await expect(calls().reports.list(ctx(), {})).resolves.toEqual({
			subscriptions: [],
		});
	});

	it('does not report success for a non-success write body', async () => {
		mockRequest.mockResolvedValue('<html>gateway</html>');
		await expect(
			calls().reports.subscribe(ctx(), {
				url: 'https://example.com/hooks/complaints',
			}),
		).rejects.toThrow('unexpected response');
		mockRequest.mockResolvedValue({ status: 'error', message: 'nope' });
		await expect(calls().reports.dispatch(ctx(), {})).rejects.toThrow(
			'unexpected response',
		);
	});

	it('marks report sends destructive', () => {
		const meta = callerapi().endpointMeta;
		expect(meta?.['reports.dispatch']?.riskLevel).toBe('destructive');
		expect(meta?.['reports.test']?.riskLevel).toBe('destructive');
	});
});
