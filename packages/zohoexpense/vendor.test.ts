import { createCorsair } from 'corsair';
import { errorHandlers } from './error-handlers';
import { zohoexpense } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const api = () =>
	createCorsair({ plugins: [zohoexpense({ key: 'fixture-access-token' })] })
		.zohoexpense.api;

afterEach(() => jest.restoreAllMocks());

const organizationId = '10234695';
const expense = {
	expense_id: '16367000000083065',
	date: '2017-02-21',
	description: 'Necessary Purchase',
};

test('follows the expense page_context', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				code: 0,
				message: 'success',
				page_context: { page: 1, per_page: 1, has_more_page: true },
				expenses: [expense],
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				code: 0,
				message: 'success',
				page_context: { page: 2, per_page: 1, has_more_page: false },
				expenses: [],
			}),
		);
	const expenses = api().expenses;
	const page = await expenses.list({ organizationId, page: 1, per_page: 1 });
	expect(page.page_context).toMatchObject({ has_more_page: true });
	await expect(
		expenses.list({
			organizationId,
			page: (page.page_context?.page ?? 0) + 1,
			per_page: 1,
		}),
	).resolves.toMatchObject({ page_context: { has_more_page: false } });
	expect(
		fetch.mock.calls.map(([url, request]) => [url, request?.method]),
	).toEqual([
		['https://www.zohoapis.com/expense/v1/expenses?page=1&per_page=1', 'GET'],
		['https://www.zohoapis.com/expense/v1/expenses?page=2&per_page=1', 'GET'],
	]);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get(
			'x-com-zoho-expense-organizationid',
		),
	).toBe('10234695');
});

test('preserves the expense not-found reason', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json(
				{ code: 1002, message: 'Expense does not exist.' },
				{ status: 404 },
			),
		);
	const error = await api()
		.expenses.get({ organizationId: '11352208', expense_id: '700000007942' })
		.catch((reason: Error) => reason);
	expect(error).toMatchObject({
		status: 404,
		message: expect.stringContaining('Expense does not exist.'),
	});
	expect(
		error instanceof Error && errorHandlers.NOT_FOUND_ERROR.match(error),
	).toBe(true);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://www.zohoapis.com/expense/v1/expenses/700000007942',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('GET');
});

test('posts expense line items in the documented JSON body', async () => {
	const result = {
		code: 0,
		message: 'The expense has been recorded.',
		expenses: [expense],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	await expect(
		api().expenses.create({
			organizationId,
			currency_id: '16367000000000097',
			date: '2017-02-21',
			line_items: [{ category_id: '16367000000000400', amount: 207.65 }],
		}),
	).resolves.toEqual(result);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://www.zohoapis.com/expense/v1/expenses',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('POST');
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
		currency_id: '16367000000000097',
		date: '2017-02-21',
		line_items: [{ category_id: '16367000000000400', amount: 207.65 }],
	});
});

test('deletes the specified expense IDs in one collection request', async () => {
	const result = {
		code: 0,
		message: 'The selected expenses have been deleted.',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	await expect(
		api().expenses.deleteMany({
			organizationId,
			expense_ids: '16367000000083065,16367000000083070',
		}),
	).resolves.toEqual(result);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://www.zohoapis.com/expense/v1/expenses?expense_ids=16367000000083065%2C16367000000083070',
	);
	expect(fetch.mock.calls[0]?.[1]).toMatchObject({ method: 'DELETE' });
	expect(fetch.mock.calls[0]?.[1]?.body).toBeUndefined();
});

test('uses the Zoho EU accounts host and sends the token to the Expense API', async () => {
	const plugin = zohoexpense({ key: 'fixture-access-token', region: 'eu' });
	expect(plugin.oauthConfig?.tokenUrl).toBe(
		'https://accounts.zoho.eu/oauth/v2/token',
	);
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json({
			code: 0,
			message: 'success',
			organizations: [{ organization_id: organizationId }],
		}),
	);
	await createCorsair({ plugins: [plugin] }).zohoexpense.api.organizations.list(
		{},
	);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://www.zohoapis.eu/expense/v1/organizations',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('GET');
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Zoho-oauthtoken fixture-access-token');
});

test('fails immediately when the organization exhausts its daily API quota', async () => {
	const message =
		'The API call for this organization has exceeded the maximum call rate limit of 1000.';
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ code: 45, message }, { status: 429 }));
	await expect(api().expenses.list({ organizationId })).rejects.toMatchObject({
		status: 429,
		message: expect.stringContaining(message),
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

test('keeps a trip itinerary ID above the safe integer range', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		new Response(
			'{"code":0,"trip":{"itineraries":[{"itinerary_id":16367000000083065,"travel_mode":"flight"}]}}',
			{
				headers: { 'content-type': 'application/json' },
			},
		),
	);
	const trip = await api().trips.get({
		organizationId,
		trip_id: '16367000000073001',
	});
	expect(trip.trip?.itineraries?.[0]?.itinerary_id).toBe('16367000000083065');
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		'https://www.zohoapis.com/expense/v1/trips/16367000000073001',
	);
	expect(request?.method).toBe('GET');
});

test.each(['?', '#'])(
	'rejects a proxy base with an empty %s delimiter',
	async (delimiter) => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		const client = createCorsair({
			plugins: [
				zohoexpense({
					key: 'fixture-access-token',
					baseUrl: `https://example.test/proxy${delimiter}`,
				}),
			],
		});
		await expect(client.zohoexpense.api.organizations.list({})).rejects.toThrow(
			/query or a fragment/,
		);
		expect(fetch).not.toHaveBeenCalled();
	},
);
