import { ApiError, request } from 'corsair/http';
import { dpd2 } from '.';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;

function ctx() {
	return { key: 'shop:secret-pass', options: {} } as never;
}

function calls() {
	const plugin = dpd2({ key: 'shop:secret-pass' });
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

describe('dpd2 endpoints', () => {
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
