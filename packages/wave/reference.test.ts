import { createCorsair } from 'corsair/core';
import { wave } from './index';

const api = () =>
	createCorsair({ plugins: [wave({ key: 'mock-wave-access' })] }).wave.api;
function respond(
	body: unknown,
	status = 200,
	headers?: Record<string, string>,
) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(JSON.stringify(body), { status, headers }),
		);
}

it('uses the Wave GraphQL URL and follows the next numbered page from pageInfo', async () => {
	const id = 'QnVzaW5lc3M6dGVzdC1idXNpbmVzcy1pZA==';
	const page = (currentPage: number) => ({
		data: {
			businesses: {
				edges: [{ node: { id, name: 'Wave Test Business' } }],
				pageInfo: { currentPage, totalPages: 2, totalCount: 2 },
			},
		},
	});
	const fetch = respond(page(1));
	fetch.mockResolvedValueOnce(new Response(JSON.stringify(page(2))));
	const first = await api().businesses.list({ page: 1, pageSize: 1 });
	expect(first).toHaveProperty('pageInfo.currentPage', 1);
	await expect(
		api().businesses.list({ page: 2, pageSize: 1 }),
	).resolves.toHaveProperty('pageInfo.currentPage', 2);
	for (const [index, [url, init]] of fetch.mock.calls.entries()) {
		expect(url).toBe('https://gql.waveapps.com/graphql/public');
		expect(init?.method).toBe('POST');
		const sent = JSON.parse(String(init?.body));
		expect(sent.query).toContain(
			'businesses(page: $page, pageSize: $pageSize, isArchived: $isArchived)',
		);
		expect(sent.variables).toEqual({ page: index + 1, pageSize: 1 });
	}
});

it('sends the written customer fields as one GraphQL input object', async () => {
	const fetch = respond({
		data: {
			customerCreate: {
				didSucceed: true,
				customer: {
					id: 'QnVzaW5lc3M6MTIzNDU7Q3VzdG9tZXI6MTIzNDU=',
					name: 'Oakwood Consulting',
				},
			},
		},
	});
	const input = {
		businessId: 'QnVzaW5lc3M6MTIzNDU=',
		name: 'Oakwood Consulting',
	};
	await expect(api().customers.create({ input })).resolves.toHaveProperty(
		'customer.name',
		input.name,
	);
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://gql.waveapps.com/graphql/public');
	expect(new Headers(init?.headers).get('authorization')).toBe(
		'Bearer mock-wave-access',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		query: expect.stringContaining(
			'mutation($input: CustomerCreateInput!) { customerCreate(input: $input)',
		),
		variables: { input },
	});
});

it('uses customerDelete with the business-qualified encoded customer ID', async () => {
	const fetch = respond({ data: { customerDelete: { didSucceed: true } } });
	const input = { id: 'QnVzaW5lc3M6MTIzNDU7Q3VzdG9tZXI6MTIzNDU=' };
	await expect(api().customers.delete({ input })).resolves.toEqual({
		didSucceed: true,
	});
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
		query:
			'mutation($input: CustomerDeleteInput!) { customerDelete(input: $input) { didSucceed inputErrors { path message code } } }',
		variables: { input },
	});
});

it.each(['', ' ', '-'])(
	'keeps the mutation reason when optional text contains no alphanumeric characters (%j)',
	async (description) => {
		respond({
			data: {
				productCreate: {
					didSucceed: false,
					inputErrors: [
						{
							path: ['input', 'description'],
							code: 'INVALID',
							message: 'Description may be empty: "".',
						},
					],
				},
			},
		});
		await expect(
			api().products.create({
				input: {
					businessId: 'QnVzaW5lc3M6MTIzNDU=',
					name: 'Monthly bookkeeping',
					unitPrice: '200.00',
					description,
				},
			}),
		).rejects.toMatchObject({
			status: 422,
			message: 'Wave 422: Description may be empty: "". (INVALID)',
		});
	},
);

it('rejects unknown nested fields before sending a mutation', async () => {
	const input = {
		businessId: 'QnVzaW5lc3M6MTIzNDU=',
		name: 'Oakwood Consulting',
		badColumn: 'unused',
	};
	await expect(api().customers.create({ input })).rejects.toThrow(
		/input.+unknown field/,
	);
});

it('keeps a successful mutation status and masks a private link in an unfamiliar response', async () => {
	respond({
		data: {
			customerCreate: [
				{ pdfUrl: 'https://gql.waveapps.com/private?token=mock-private' },
			],
		},
	});
	await expect(
		api().customers.create({
			input: { businessId: 'QnVzaW5lc3M6MTIzNDU=', name: 'Oakwood Consulting' },
		}),
	).resolves.toEqual({ ok: true, status: 200, body: [{}] });
});

it('refreshes a named tenant using the registered redirect URI', async () => {
	const setAccessToken = jest.fn();
	const keys = {
		get_integration_credentials: async () => ({
			client_id: 'mock-wave-client',
			client_secret: 'mock-wave-client-secret',
			redirect_url: 'https://your-site.com/callback/wave/authorize',
		}),
		get_access_token: async () => 'expired',
		get_expires_at: async () => '1',
		get_refresh_token: async () => 'mock-wave-refresh',
		set_access_token: setAccessToken,
		set_expires_at: jest.fn(),
		set_refresh_token: jest.fn(),
		set_scope: jest.fn(),
	};
	const fetch = respond({
		access_token: 'mock-wave-refreshed',
		expires_in: 1200,
		token_type: 'Bearer',
		refresh_token: 'mock-wave-rotated',
	});
	const keyBuilder = wave({
		authType: 'oauth_2',
		key: 'default-personal-key',
	}).keyBuilder;
	expect(keyBuilder).toBeDefined();
	if (!keyBuilder) throw new Error('Wave key builder missing');
	const context = {
		authType: 'oauth_2',
		tenantId: 'ledger-a',
		keys,
	} as unknown as Parameters<typeof keyBuilder>[0];
	await expect(keyBuilder(context, 'endpoint')).resolves.toBe(
		'mock-wave-refreshed',
	);
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://api.waveapps.com/oauth2/token/');
	expect(
		Object.fromEntries(new URLSearchParams(String(init?.body))),
	).toMatchObject({
		grant_type: 'refresh_token',
		refresh_token: 'mock-wave-refresh',
		redirect_uri: 'https://your-site.com/callback/wave/authorize',
		client_id: 'mock-wave-client',
		client_secret: 'mock-wave-client-secret',
	});
	expect(setAccessToken).toHaveBeenCalledWith('mock-wave-refreshed');
});

it.each([
	['customers', '[CustomerSort!]! = [CREATED_AT_DESC]'],
	['estimates', 'EstimateSort! = CREATED_AT_DESC'],
	['invoices', '[InvoiceSort!]! = [CREATED_AT_DESC]'],
	['products', '[ProductSort!]! = [CREATED_AT_DESC]'],
] as const)(
	'lists %s without a sort, in the order Wave uses itself',
	async (group, sort) => {
		const fetch = respond({ data: { business: { [group]: { edges: [] } } } });
		const input = { businessId: 'QnVzaW5lc3M6MTIzNDU=' };
		await expect(api()[group].list(input)).resolves.toEqual({ edges: [] });
		const sent = JSON.parse(String(fetch.mock.calls[0]?.[1]?.body));
		expect(sent.query).toContain(`$sort: ${sort}`);
		expect(sent.variables).toEqual(input);
	},
);

it('takes a draft invoice: as a filter, and as the status to save', async () => {
	const fetch = respond({ data: { business: { invoices: { edges: [] } } } });
	await api().invoices.list({
		businessId: 'QnVzaW5lc3M6MTIzNDU=',
		status: 'DRAFT',
		sort: ['AMOUNT_DUE_ASC'],
	});
	fetch.mockResolvedValueOnce(
		Response.json({ data: { invoicePatch: { didSucceed: true } } }),
	);
	const input = {
		id: 'QnVzaW5lc3M6MTIzNDU7SW52b2ljZToxMjM0NQ==',
		status: 'DRAFT',
	} as const;
	await api().invoices.update({ input });
	expect(JSON.parse(String(fetch.mock.calls[1]?.[1]?.body)).variables).toEqual({
		input,
	});
});
