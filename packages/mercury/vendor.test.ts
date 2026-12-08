import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { mercury } from './index';

const sandbox = true;
const { api } = createCorsair({
	plugins: [mercury({ sandbox, key: 'mock-mercury-token' })],
}).mercury;
const accountId = '3fa85f64-5717-4562-b3fc-2c963f66afa6';
const recipientId = '9aa38e04-cbed-4072-9bd1-08e5a4ce7a80';

beforeEach(() => {
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});
afterEach(() => jest.restoreAllMocks());

it('follows the documented account transaction offset', async () => {
	const first = {
		total: 2,
		transactions: [
			{
				id: '1d3042b6-af63-11f0-89d2-3503f2fcfef7',
				status: 'sent',
				amount: 100,
			},
		],
	};
	const second = {
		total: 2,
		transactions: [
			{
				id: 'bfa85eaa-afab-11f0-8fea-17d650f2306e',
				status: 'sent',
				amount: 50,
			},
		],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const page = await api.accounts.listTransactions({
		accountId,
		limit: 1,
		offset: 0,
	});
	expect(page).toEqual(first);
	await expect(
		api.accounts.listTransactions({
			accountId,
			limit: 1,
			offset: page.transactions?.length ?? 0,
		}),
	).resolves.toEqual(second);
	for (const [index, [url, init]] of fetch.mock.calls.entries()) {
		const request = new URL(String(url));
		expect(request.origin + request.pathname).toBe(
			'https://api-sandbox.mercury.com/api/v1/account/3fa85f64-5717-4562-b3fc-2c963f66afa6/transactions',
		);
		expect(Object.fromEntries(request.searchParams)).toEqual({
			limit: '1',
			offset: String(index),
		});
		expect(init).toMatchObject({ method: 'GET', body: undefined });
	}
});

it('sends the ACH payment body with the caller’s idempotency key', async () => {
	const result = {
		id: '1d3042b6-af63-11f0-89d2-3503f2fcfef7',
		status: 'pending',
		amount: 100,
		accountId,
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	await expect(
		api.transactions.send({
			accountId,
			recipientId,
			amount: 100,
			paymentMethod: 'ach',
			idempotencyKey: 'payment-01',
		}),
	).resolves.toEqual(result);
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://api-sandbox.mercury.com/api/v1/account/3fa85f64-5717-4562-b3fc-2c963f66afa6/transactions',
	);
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual({
		recipientId: '9aa38e04-cbed-4072-9bd1-08e5a4ce7a80',
		amount: 100,
		paymentMethod: 'ach',
		idempotencyKey: 'payment-01',
	});
});

it('deletes the selected expense category', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(
		api.categories.delete({ expenseCategoryId: accountId }),
	).resolves.toEqual({ success: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://api-sandbox.mercury.com/api/v1/categories/3fa85f64-5717-4562-b3fc-2c963f66afa6',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('keeps the account-not-found reason from Mercury', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ message: 'accountId not found' }, { status: 404 }),
		);
	const error = await api.accounts
		.listTransactions({ accountId })
		.catch((failure: unknown) => failure);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 404,
		message: 'Mercury 404: accountId not found',
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://api-sandbox.mercury.com/api/v1/account/3fa85f64-5717-4562-b3fc-2c963f66afa6/transactions',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
});

it('sends the sandbox token as a Bearer credential', async () => {
	const result = { accounts: [{ id: accountId, name: 'Mercury Checking' }] };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	await expect(api.accounts.list({})).resolves.toEqual(result);
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://api-sandbox.mercury.com/api/v1/accounts');
	expect(init?.method).toBe('GET');
	expect(new Headers(init?.headers).get('authorization')).toBe(
		'Bearer mock-mercury-token',
	);
});
