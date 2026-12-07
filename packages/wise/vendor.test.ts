import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { wise } from './index';

const { api } = createCorsair({
	plugins: [wise({ key: 'mock-personal-token' })],
}).wise;
const profileId = 22016766;

beforeEach(() => {
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});
afterEach(() => jest.restoreAllMocks());

it('continues transfer pagination with the next offset', async () => {
	const first = [
		{
			id: 111,
			status: 'outgoing_payment_sent',
			sourceCurrency: 'GBP',
			targetCurrency: 'EUR',
		},
	];
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json([]));
	const page = await api.transfers.list({
		profile: profileId,
		limit: 1,
		offset: 0,
	});
	expect(page).toEqual(first);
	await expect(
		api.transfers.list({ profile: profileId, limit: 1, offset: page.length }),
	).resolves.toEqual([]);
	for (const [index, [url, init]] of fetch.mock.calls.entries()) {
		const request = new URL(String(url));
		expect(request.origin + request.pathname).toBe(
			'https://api.wise.com/2026Q4/transfers',
		);
		expect(Object.fromEntries(request.searchParams)).toEqual({
			profile: '22016766',
			limit: '1',
			offset: String(index),
		});
		expect(init).toMatchObject({ method: 'GET', body: undefined });
	}
});

it('sends a balance creation body and its idempotency header', async () => {
	const idempotencyKey = 'f47ac10b-58cc-4372-a567-0e02b2c3d479';
	const result = { id: 111, currency: 'EUR', type: 'STANDARD' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	await expect(
		api.balances.create({
			profileId,
			currency: 'EUR',
			type: 'STANDARD',
			idempotencyKey,
		}),
	).resolves.toEqual(result);
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://api.wise.com/2026Q4/profiles/22016766/balances');
	expect(init?.method).toBe('POST');
	expect(new Headers(init?.headers).get('x-idempotence-uuid')).toBe(
		idempotencyKey,
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		currency: 'EUR',
		type: 'STANDARD',
	});
});

it('closes the selected currency balance with DELETE', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(
		api.balances.delete({ profileId, balanceId: 111 }),
	).resolves.toEqual({ success: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://api.wise.com/2026Q4/profiles/22016766/balances/111',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('maps Wise validation errors and keeps the vendor message', async () => {
	const response = {
		errors: [
			{
				code: 'invalid',
				message: 'Invalid currency',
				path: 'currency',
				arguments: [],
			},
		],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(response, { status: 400 }));
	const error = await api.balances
		.create({ profileId, currency: 'ZZZ', type: 'STANDARD' })
		.catch((failure: unknown) => failure);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 400,
		message: 'Wise 400: currency: Invalid currency',
	});
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://api.wise.com/2026Q4/profiles/22016766/balances');
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual({
		currency: 'ZZZ',
		type: 'STANDARD',
	});
});

it('uses the personal token as a Bearer credential on the profiles route', async () => {
	const result = [{ id: profileId, type: 'personal' }];
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	await expect(api.profiles.list({})).resolves.toEqual(result);
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://api.wise.com/2026Q4/profiles');
	expect(init?.method).toBe('GET');
	expect(new Headers(init?.headers).get('authorization')).toBe(
		'Bearer mock-personal-token',
	);
});
