import { ApiError, request } from 'corsair/http';
import { getdpd } from '.';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;

function ctx() {
	return { key: 'shop:secret-pass', options: {} } as never;
}

function calls() {
	const plugin = getdpd({ key: 'shop:secret-pass' });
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

describe('getdpd endpoints', () => {
	it('pings with basic credentials and leaves bearer unset', async () => {
		mockRequest.mockResolvedValue({ status: 'SUCCESS' });
		const result = await calls().account.ping(ctx());
		expect(result).toEqual({ status: 'SUCCESS' });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://api.getdpd.com/v2',
			USERNAME: 'shop',
			PASSWORD: 'secret-pass',
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({ method: 'GET', url: '/' });
	});

	it('lists storefronts without contact emails', async () => {
		mockRequest.mockResolvedValue([
			{
				id: 12,
				name: 'Shop',
				type: 'cart',
				currency: 'USD',
				contact_email: 'owner@example.com',
				contact_name: 'Owner',
				url: 'https://shop.example',
			},
		]);
		const result = await calls().storefronts.list(ctx(), { page: 1 });
		expect(result).toEqual({
			storefronts: [{ id: '12', name: 'Shop', type: 'cart', currency: 'USD' }],
		});
		expect(JSON.stringify(result)).not.toContain('owner@example.com');
		expect(sent().options).toMatchObject({
			method: 'GET',
			url: '/storefronts',
			query: { page: 1 },
		});
	});

	it('returns customer ids only and treats an empty list as no rows', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{ method: 'GET', url: 'https://api.getdpd.com/v2/customers' },
				{
					url: 'https://api.getdpd.com/v2/customers',
					ok: false,
					status: 404,
					statusText: 'Not Found',
					body: { status: 'NOTFOUND' },
				},
				'missing',
			),
		);
		await expect(calls().customers.list(ctx(), {})).resolves.toEqual({
			customers: [],
		});
	});

	it('posts notification fields as a form body', async () => {
		mockRequest.mockResolvedValue('VERIFIED');
		const result = await calls().notifications.verify(ctx(), {
			fields: [
				{ key: 'verify_sign', value: 'abc123signature' },
				{ key: 'purchase_id', value: '99' },
			],
		});
		expect(result).toEqual({ status: 'VERIFIED' });
		expect(sent().options).toMatchObject({
			method: 'POST',
			url: '/notification/verify',
			body: 'verify_sign=abc123signature&purchase_id=99',
			mediaType: 'application/x-www-form-urlencoded',
		});
	});

	it('lists purchases on a later page', async () => {
		mockRequest.mockResolvedValue([
			{ id: 7, status: 'ACT', customer: { email: 'a@example.com' } },
		]);
		const result = await calls().purchases.list(ctx(), { page: 101 });
		expect(result).toEqual({ purchases: [{ id: '7', status: 'ACT' }] });
		expect(JSON.stringify(result)).not.toContain('example.com');
		expect(sent().options).toMatchObject({
			method: 'GET',
			url: '/purchases',
			query: { page: 101 },
		});
	});

	it('lists subscribers with their subscription status', async () => {
		mockRequest.mockResolvedValue([
			{ id: 34, username: 'a@example.com', subscription: { status: 'ACTIVE' } },
		]);
		const result = await calls().subscribers.list(ctx(), {
			storefront_id: '12',
			page: 2,
		});
		expect(result).toEqual({ subscribers: [{ id: '34', status: 'ACTIVE' }] });
		expect(sent().options).toMatchObject({
			method: 'GET',
			url: '/storefronts/12/subscribers',
			query: { page: 2 },
		});
	});

	it('verifies a subscriber by id or username', async () => {
		mockRequest.mockResolvedValue('TRIAL');
		await expect(
			calls().subscribers.verify(ctx(), {
				storefront_id: '12',
				subscriber_id: '34',
			}),
		).resolves.toEqual({ status: 'TRIAL' });
		expect(sent().options).toMatchObject({
			method: 'GET',
			url: '/storefronts/12/subscribers/verify',
			query: { id: '34' },
		});
		mockRequest.mockReset();
		mockRequest.mockResolvedValue('ACTIVE');
		await expect(
			calls().subscribers.verify(ctx(), {
				storefront_id: '12',
				username: 'a@example.com',
			}),
		).resolves.toEqual({ status: 'ACTIVE' });
		expect(sent().options?.query).toMatchObject({ username: 'a@example.com' });
	});

	it('rejects a subscriber check without an id or username', async () => {
		await expect(
			calls().subscribers.verify(ctx(), { storefront_id: '12' }),
		).rejects.toThrow('subscriber_id is invalid');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('forwards a long notification with multi-line values', async () => {
		mockRequest.mockResolvedValue('VERIFIED');
		const fields = Array.from({ length: 60 }, (_, index) => ({
			key: `item_${index}`,
			value: index === 0 ? 'line one\nline two' : String(index),
		}));
		fields.push({ key: 'verify_sign', value: 'sig' });
		await expect(
			calls().notifications.verify(ctx(), { fields }),
		).resolves.toEqual({ status: 'VERIFIED' });
		expect(String(sent().options?.body)).toContain('item_59=59');
	});

	it('rejects a malformed response', async () => {
		mockRequest.mockResolvedValue([null]);
		await expect(calls().purchases.list(ctx(), {})).rejects.toThrow(
			'DPD response is invalid',
		);
		mockRequest.mockResolvedValue(undefined);
		await expect(calls().account.ping(ctx())).rejects.toThrow(
			'DPD response is invalid',
		);
	});

	it('rejects wrong-typed fields and keeps missing ones', async () => {
		mockRequest.mockResolvedValue([{ id: {}, status: 'ACT' }]);
		await expect(calls().purchases.list(ctx(), {})).rejects.toThrow(
			'DPD response is invalid',
		);
		mockRequest.mockResolvedValue([{ id: 7, name: 42 }]);
		await expect(calls().storefronts.list(ctx(), {})).rejects.toThrow(
			'DPD response is invalid',
		);
		mockRequest.mockResolvedValue([{ id: 1.5 }]);
		await expect(calls().customers.list(ctx(), {})).rejects.toThrow(
			'DPD response is invalid',
		);
		mockRequest.mockResolvedValue([{ id: 3, subscription: 'ACTIVE' }]);
		await expect(
			calls().subscribers.list(ctx(), { storefront_id: '5' }),
		).rejects.toThrow('DPD response is invalid');
		mockRequest.mockResolvedValue([
			{ id: 3, subscription: null },
			{ id: 4, status: null },
		]);
		await expect(
			calls().subscribers.list(ctx(), { storefront_id: '5' }),
		).resolves.toEqual({ subscribers: [{ id: '3' }, { id: '4' }] });
	});

	it('requires arrays for lists and one object for storefronts.get', async () => {
		mockRequest.mockResolvedValue({ status: 'ERROR' });
		await expect(calls().purchases.list(ctx(), {})).rejects.toThrow(
			'DPD response is invalid',
		);
		mockRequest.mockResolvedValue({ id: 12, name: 'Shop', currency: 'USD' });
		await expect(
			calls().storefronts.get(ctx(), { storefront_id: '12' }),
		).resolves.toEqual({
			storefronts: [{ id: '12', name: 'Shop', currency: 'USD' }],
		});
		mockRequest.mockResolvedValue([{ id: 12 }]);
		await expect(
			calls().storefronts.get(ctx(), { storefront_id: '12' }),
		).rejects.toThrow('DPD response is invalid');
	});

	it('rejects undocumented verification statuses', async () => {
		mockRequest.mockResolvedValue('ACTIVE');
		await expect(
			calls().notifications.verify(ctx(), {
				fields: [{ key: 'verify_sign', value: 'sig' }],
			}),
		).rejects.toThrow();
		mockRequest.mockResolvedValue('VERIFIED');
		await expect(
			calls().subscribers.verify(ctx(), {
				storefront_id: '12',
				subscriber_id: '34',
			}),
		).rejects.toThrow();
	});

	it('rejects a storefront id with a slash', async () => {
		await expect(
			calls().storefronts.get(ctx(), { storefront_id: '../2' }),
		).rejects.toThrow('storefront_id is invalid');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('strips the password from api errors', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'GET',
					url: 'https://api.getdpd.com/v2/storefronts/12',
				},
				{
					url: 'https://api.getdpd.com/v2/storefronts/12',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { message: 'bad secret-pass' },
				},
				'nope',
			),
		);
		const error = await calls()
			.storefronts.get(ctx(), { storefront_id: '12' })
			.then(
				() => {
					throw new Error('expected an api error');
				},
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.message).toBe('DPD HTTP 401');
		expect(api.url).toBe('');
		expect(api.body).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain('secret-pass');
	});
});
