import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import fixtures from './fixtures.json';
import { cardly } from './index';

const key = 'test_unit-cardly';
const client = () => createCorsair({ plugins: [cardly({ key })] }).cardly.api;
let fetchMock: jest.SpyInstance<
	ReturnType<typeof fetch>,
	Parameters<typeof fetch>
>;

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch');
});
afterEach(() => jest.restoreAllMocks());

it.each(fixtures)(
	'uses the documented Cardly wire contract for $op',
	async ({ op, method, url, input, response }) => {
		fetchMock.mockResolvedValueOnce(Response.json(response));
		const [group = '', action = ''] = op.split('.');
		const api = client() as unknown as Record<
			string,
			Record<string, (args: unknown) => Promise<unknown>>
		>;
		await expect(api[group]![action]!(input)).resolves.toEqual({
			data: response.data,
			testMode: true,
		});
		const [request, init] = fetchMock.mock.calls[0] ?? [];
		const headers = new Headers(init?.headers);
		expect(String(request)).toBe(url);
		expect(init?.method).toBe(method);
		expect(headers.get('API-Key')).toBe(key);
		expect(init?.redirect).toBe('manual');
		expect(
			typeof init?.body === 'string' ? JSON.parse(init.body) : undefined,
		).toEqual('body' in input ? input.body : undefined);
		expect(headers.get('Content-Type')).toBe(
			'body' in input ? 'text/json' : null,
		);
	},
);

it('passes documented offsets to credit history and media requests', async () => {
	fetchMock.mockImplementation(async () =>
		Response.json({ state: { status: 'OK' }, data: { results: [] } }),
	);
	const api = client();
	await api.account.listCreditHistory({ limit: 10, offset: 20 });
	await api.account.listGiftCreditHistory({ limit: 10, offset: 20 });
	await api.media.list({ limit: 10, offset: 0 });
	expect(fetchMock.mock.calls.map(([url]) => String(url))).toEqual([
		'https://api.card.ly/v2/account/credit-history?limit=10&offset=20',
		'https://api.card.ly/v2/account/gift-credit-history?limit=10&offset=20',
		'https://api.card.ly/v2/media?limit=10&offset=0',
	]);
});

it('preserves the provider validation error with empty and punctuation values', async () => {
	for (const name of ['', '-', ' ']) {
		fetchMock.mockResolvedValueOnce(
			Response.json(
				{
					state: { status: 'ERROR', messages: ['Name is required.'] },
					data: null,
				},
				{ status: 422 },
			),
		);
		await expect(
			client().contactLists.create({ body: { name } }),
		).rejects.toMatchObject({
			status: 422,
			message: 'Cardly HTTP 422: Name is required.',
		});
	}
});

it('redacts the signing secret and API key in webhook details', async () => {
	fetchMock.mockResolvedValueOnce(
		Response.json({
			state: { status: 'OK' },
			data: {
				id: 'example',
				secret: 'unit-only-signing-secret',
				description: key,
			},
		}),
	);
	await expect(
		client().webhooks.get({ id: '11111111-1111-4111-8111-111111111111' }),
	).resolves.toEqual({
		data: { id: 'example', description: '[REDACTED]' },
		testMode: undefined,
	});
});

it('uses the same supplied idempotency key and sends a paid order only once', async () => {
	const row = fixtures.find(({ op }) => op === 'orders.place');
	const body = row?.input.body as Parameters<
		ReturnType<typeof client>['orders']['place']
	>[0]['body'];
	fetchMock.mockResolvedValueOnce(
		Response.json(
			{
				state: { status: 'ERROR', messages: [{ message: 'Retry later.' }] },
				data: null,
			},
			{ status: 429, headers: { 'Retry-After': '0' } },
		),
	);
	await expect(
		client().orders.place({ body, idempotencyKey: 'same-order' }),
	).rejects.toMatchObject({ status: 429 });
	expect(fetchMock).toHaveBeenCalledTimes(1);
	expect(
		new Headers(fetchMock.mock.calls[0]?.[1]?.headers).get('Idempotency-Key'),
	).toBe('same-order');
});

it('uses the default option when storage is empty and prefers the encrypted stored key', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'cardly', 'default');
		const app = createCorsair({
			plugins: [cardly({ key })],
			database: db.db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.keys.cardly.issue_new_dek();
		await app.cardly.keys.issue_new_dek();
		const balance = { state: { status: 'OK' }, data: {} };
		fetchMock
			.mockResolvedValueOnce(Response.json(balance))
			.mockResolvedValueOnce(Response.json(balance));
		await app.cardly.api.account.getBalance({});
		await app.cardly.keys.set_api_key('test_stored-cardly');
		await app.cardly.api.account.getBalance({});
		expect(
			fetchMock.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('API-Key'),
			),
		).toEqual([key, 'test_stored-cardly']);
	} finally {
		db.cleanup();
	}
});

it('returns success for an empty read and an empty write response', async () => {
	fetchMock.mockResolvedValueOnce(new Response(null, { status: 200 }));
	fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(client().account.getBalance({})).resolves.toEqual({
		ok: true,
		status: 200,
	});
	await expect(
		client().contactLists.create({ body: { name: 'Sample' } }),
	).resolves.toEqual({ ok: true, status: 204 });
});

it('accepts Cardly IDs, offset pagination, null artwork pages, and numeric postcodes', async () => {
	const id = '484ed6af-416e-1f76-7807-c88104734f09';
	const listId = 'd2e2f6e6-9802-bae0-bae0-fa980241db73';
	fetchMock.mockResolvedValueOnce(
		Response.json({
			state: { status: 'OK' },
			data: {
				results: [{ id, artwork: ['https://example.com/art.png', null] }],
			},
		}),
	);
	fetchMock.mockResolvedValueOnce(
		Response.json({
			state: { status: 'OK' },
			data: { id, postcode: 12345, email: 'sample@example.com' },
		}),
	);
	const artwork = await client().artwork.list({ limit: 10, offset: 20 });
	expect(artwork).toMatchObject({
		data: { results: [{ id, artwork: ['https://example.com/art.png', null] }] },
	});
	expect(String(fetchMock.mock.calls[0]?.[0])).toBe(
		'https://api.card.ly/v2/art?limit=10&offset=20',
	);
	await expect(client().contacts.get({ listId, id })).resolves.toMatchObject({
		data: { postcode: 12345, email: 'sample@example.com' },
	});
	expect(String(fetchMock.mock.calls[1]?.[0])).toBe(
		`https://api.card.ly/v2/contact-lists/${listId}/contacts/${id}`,
	);
});

it('lets UK addresses omit a region and rejects an incomplete order line', async () => {
	fetchMock.mockResolvedValueOnce(
		Response.json({ state: { status: 'OK' }, data: {} }),
	);
	const artwork = '484ed6af-416e-1f76-7807-c88104734f09';
	await expect(
		client().orders.preview({
			body: {
				artwork,
				recipient: {
					firstName: 'Sample',
					address: 'Example Street',
					city: 'London',
					country: 'GB',
					postcode: 'SW1A 1AA',
				},
			},
		}),
	).resolves.toMatchObject({ data: {} });
	await expect(
		client().orders.place({ body: { lines: [{ messages: {} }] } } as never),
	).rejects.toThrow('Invalid Cardly input');
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('does not replay a paid order when the caller requests generic retries', async () => {
	fetchMock.mockResolvedValueOnce(
		Response.json(
			{ state: { status: 'ERROR', messages: ['Unconfirmed.'] }, data: null },
			{ status: 500 },
		),
	);
	const api = createCorsair({
		plugins: [
			cardly({
				key,
				errorHandlers: {
					DEFAULT: {
						match: () => true,
						handler: async () => ({ maxRetries: 1 }),
					},
				},
			}),
		],
	}).cardly.api;
	const row = fixtures.find(({ op }) => op === 'orders.place');
	const body = row?.input.body as Parameters<
		typeof api.orders.place
	>[0]['body'];
	await expect(api.orders.place({ body })).rejects.toMatchObject({
		status: 500,
	});
	expect(fetchMock).toHaveBeenCalledTimes(1);
});
