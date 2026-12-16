import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { planyo } from './index';

const key = 'test_credential';
const api = createCorsair({ plugins: [planyo({ key })] }).planyo.api;
const original = global.fetch;
afterEach(() => {
	global.fetch = original;
});

// Fixtures include invalid JSON shapes to exercise the provider boundary.
function respond(body: unknown, status = 200) {
	const fetchMock = jest.fn(
		async (_url: Parameters<typeof fetch>[0], _init?: RequestInit) =>
			Response.json(body, { status, headers: { 'Retry-After': '0' } }),
	);
	global.fetch = fetchMock;
	return fetchMock;
}

it('removes echoed credentials from HTTP errors', async () => {
	respond({ message: key }, 401);
	const request = api.addons.list({});
	await expect(request).rejects.toMatchObject({ status: 401 });
	try {
		await request;
	} catch (error) {
		if (!(error instanceof ApiError)) throw error;
		expect(JSON.stringify(error) + error.message).not.toContain(key);
	}
});
it('keeps retry timing after the three shared retries', async () => {
	const mock = respond({ message: key }, 429);
	await expect(api.addons.list({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 0,
	});
	expect(mock).toHaveBeenCalledTimes(4);
});
const period = {
	resource_id: 12,
	start_time: '2027-01-01',
	end_time: '2027-01-02',
};
const booking = { ...period, quantity: 1 };
const customer = { email: 'ada@example.com', first_name: 'Ada' };

function success(data: object, method: string) {
	const mock = respond({ response_code: 0, data });
	return () => {
		const [url, init] = mock.mock.calls[0] ?? [];
		const target = new URL(String(url));
		expect(target.origin + target.pathname).toBe(
			'https://www.planyo.com/rest/',
		);
		expect(new Headers(init?.headers).has('authorization')).toBe(false);
		expect(target.search).toBe('');
		expect(init?.method).toBe('POST');
		expect(new Headers(init?.headers).get('content-type')).toBe(
			'application/x-www-form-urlencoded',
		);
		const form = new URLSearchParams(String(init?.body));
		expect(form.get('api_key')).toBe(key);
		expect(form.get('method')).toBe(method);
		return Object.fromEntries(form);
	};
}
it.each([{ user_id: 34 }, customer])(
	'sends reservation identity %p',
	async (identity) => {
		const query = success(
			{ reservation_id: 45, status: 1 },
			'make_reservation',
		);
		await expect(
			api.reservations.create({ ...booking, ...identity }),
		).resolves.toEqual({ id: '45', status: '1' });
		expect(query()).toMatchObject(
			'user_id' in identity ? { user_id: '34' } : customer,
		);
	},
);
it('creates a user and preserves an existing-user result', async () => {
	const query = success({ user_id: 11, is_new: 0 }, 'add_user');
	await expect(api.users.create(customer)).resolves.toEqual({
		id: '11',
		is_new: false,
	});
	expect(query()).toMatchObject(customer);
});
it('keeps every add-on', async () => {
	const query = success(
		{
			products: Array.from({ length: 23 }, (_, i) => ({
				id: i + 1,
				name: 'Extra',
			})),
		},
		'list_additional_products',
	);
	const { addons } = await api.addons.list({});
	expect(addons[22]).toEqual({ id: '23', name: 'Extra' });
	query();
});
it('pages coupons and drops codes and emails', async () => {
	const query = success(
		{
			results: [{ id: 2, type: 1, email: customer.email, coupon_code: 'SAVE' }],
		},
		'list_coupons',
	);
	await expect(api.coupons.list({ page: 2, page_size: 50 })).resolves.toEqual({
		coupons: [{ id: '2', type: '1' }],
	});
	expect(query()).toMatchObject({ page: '2', page_size: '50' });
});
it('retains zero availability', async () => {
	const query = success(
		{ is_available: '0', quantity_available: 0 },
		'is_resource_available',
	);
	await expect(api.availability.get(booking)).resolves.toEqual({
		is_available: false,
		quantity_available: 0,
	});
	expect(query()).toMatchObject({ quantity: '1', resource_id: '12' });
});
it('forwards vacation pagination without losing rows', async () => {
	const query = success(
		{
			results: Array.from({ length: 25 }, (_, i) => ({
				...period,
				vacation_id: i + 1,
			})),
		},
		'list_vacations',
	);
	const { blackouts } = await api.blackouts.list({
		...period,
		page: 0,
		page_size: 25,
	});
	expect(blackouts[24]).toEqual({ ...period, id: '25', resource_id: '12' });
	expect(query()).toMatchObject({ page: '0', page_size: '25', type: 'all' });
});
it('omits reviewer details', async () => {
	const query = success(
		{
			results: [
				{ rating: '5', date: period.start_time, resource_id: 12, ...customer },
			],
		},
		'list_reviews',
	);
	await expect(
		api.reviews.list({ resource_id: 12, limit: 50 }),
	).resolves.toEqual({
		reviews: [{ rating: 5, date: period.start_time, resource_id: '12' }],
	});
	expect(query()).toMatchObject({ limit: '50' });
});
it('rejects invalid inputs before HTTP', async () => {
	const mock = respond({});
	await expect(api.reservations.create(booking)).rejects.toThrow(
		'Invalid Planyo input',
	);
	await expect(
		api.availability.get({ ...booking, quantity: -1 }),
	).rejects.toThrow('Invalid Planyo input');
	expect(mock).not.toHaveBeenCalled();
});
it('does not substitute defaults for malformed data', async () => {
	respond({ response_code: 0, data: {} });
	await expect(api.availability.get(booking)).rejects.toThrow(
		'Invalid Planyo response',
	);
	await expect(api.addons.list({})).rejects.toThrow('Invalid Planyo response');
});
it('does not retry a possible daily quota exhaustion', async () => {
	const mock = respond({ response_code: 5, response_message: key });
	await expect(api.addons.list({})).rejects.toMatchObject({ status: 429 });
	expect(mock).toHaveBeenCalledTimes(1);
});
