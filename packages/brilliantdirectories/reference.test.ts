import { createCorsair } from 'corsair/core';
import { brilliantdirectoriesEndpointsNested } from './endpoints/catalog';
import { getBrilliantdirectoriesOutputSchema } from './endpoints/openapi-schema';
import type { BrilliantdirectoriesContext } from './index';
import { brilliantdirectories } from './index';
import responseFixtures from './response-fixtures.json';
import wireFixtures from './wire-fixtures.json';

const origin = 'https://directory.example.com';
const key = 'mock-directory-key';
const client = createCorsair({
	plugins: [brilliantdirectories({ key, siteUrl: origin })],
});

function response(
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json', ...headers },
	});
}

function endpoint(id: string) {
	let candidate: unknown = brilliantdirectoriesEndpointsNested;
	for (const part of id.split('.'))
		candidate = (candidate as Record<string, unknown>)[part];
	expect(typeof candidate).toBe('function');
	return candidate as (
		ctx: BrilliantdirectoriesContext,
		args: unknown,
	) => Promise<unknown>;
}

it.each(wireFixtures)(
	'$id sends the method and form fields in the public reference',
	async (entry) => {
		const transport = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response(entry.response));
		const connection = JSON.stringify({ key, origin });
		const result = await endpoint(entry.id)(
			{ key: connection, options: {} } as BrilliantdirectoriesContext,
			entry.args,
		);
		expect(result).toBeDefined();
		expect(transport).toHaveBeenCalledTimes(1);
		const [input, init] = transport.mock.calls[0] ?? [];
		const url = new URL(String(input));
		expect(url.origin).toBe(origin);
		expect(url.pathname).toBe(entry.route);
		expect(Object.fromEntries(url.searchParams)).toEqual(
			Object.fromEntries(
				Object.entries(entry.query).map(([field, value]) => [
					field,
					String(value),
				]),
			),
		);
		expect(init?.method).toBe(entry.method);
		expect(new Headers(init?.headers).get('x-api-key')).toBe(key);
		const form =
			entry.form &&
			Object.fromEntries(
				Object.entries(entry.form).map(([field, value]) => [
					field,
					String(value),
				]),
			);
		expect(
			init?.body
				? Object.fromEntries(new URLSearchParams(String(init.body)))
				: null,
		).toEqual(form);
	},
);

it.each(Object.entries(responseFixtures))(
	'parses documented 2xx examples for %s',
	(id, examples) => {
		expect(examples.length).toBeGreaterThan(0);
		for (const example of examples)
			expect(
				getBrilliantdirectoriesOutputSchema(id).safeParse(example).success,
			).toBe(true);
	},
);

it('paginates member records with the returned page token', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response({
				status: 'success',
				total: 84,
				current_page: 1,
				total_pages: 4,
				next_page: 'MipfKjI1',
				message: [{ user_id: 1 }],
			}),
		)
		.mockResolvedValueOnce(
			response({
				status: 'success',
				total: 84,
				current_page: 2,
				total_pages: 4,
				message: [{ user_id: 26 }],
			}),
		);
	const first = await client.brilliantdirectories.api.users.list({ limit: 25 });
	if (!first.next_page) throw new Error('Expected the next-page cursor');
	await client.brilliantdirectories.api.users.list({
		limit: 25,
		page: first.next_page,
	});
	expect(String(transport.mock.calls[0]?.[0])).toBe(
		`${origin}/api/v2/user/get?limit=25`,
	);
	expect(String(transport.mock.calls[1]?.[0])).toBe(
		`${origin}/api/v2/user/get?limit=25&page=MipfKjI1`,
	);
	expect(
		new Headers(transport.mock.calls[1]?.[1]?.headers).get('x-api-key'),
	).toBe(key);
});

it('creates then deletes a lead with form bodies', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response({ status: 'success', message: { lead_id: 201 } }),
		)
		.mockResolvedValueOnce(
			response({ status: 'success', message: 'leads record was deleted' }),
		);
	const lead = {
		lead_name: 'Bob Johnson',
		lead_email: 'bob@example.com',
		lead_message: 'I need a plumber for a leak',
	};
	await client.brilliantdirectories.api.leads.create(lead);
	await expect(
		client.brilliantdirectories.api.leads.delete({ lead_id: 201 }),
	).resolves.toEqual({
		status: 'success',
		message: 'leads record was deleted',
	});
	expect(String(transport.mock.calls[0]?.[0])).toBe(
		`${origin}/api/v2/leads/create`,
	);
	expect(transport.mock.calls[0]?.[1]?.method).toBe('POST');
	expect(
		new Headers(transport.mock.calls[0]?.[1]?.headers).get('content-type'),
	).toBe('application/x-www-form-urlencoded');
	expect(
		Object.fromEntries(
			new URLSearchParams(String(transport.mock.calls[0]?.[1]?.body)),
		),
	).toEqual(lead);
	expect(String(transport.mock.calls[1]?.[0])).toBe(
		`${origin}/api/v2/leads/delete`,
	);
	expect(transport.mock.calls[1]?.[1]?.method).toBe('DELETE');
	expect(String(transport.mock.calls[1]?.[1]?.body)).toBe('lead_id=201');
});

it('uses PHP bracket encoding for multiple filter clauses', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ status: 'success', message: [] }));
	await client.brilliantdirectories.api.users.list({
		property: ['first_name', 'active'],
		property_value: ['John', '2'],
		property_logic: ['eq', 'eq'],
	});
	const query = new URL(String(transport.mock.calls[0]?.[0])).searchParams;
	expect(query.getAll('property[]')).toEqual(['first_name', 'active']);
	expect(query.getAll('property_value[]')).toEqual(['John', '2']);
	expect(query.getAll('property_logic[]')).toEqual(['eq', 'eq']);
});

it('preserves the documented error envelope and status', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				status: 'error',
				message: 'API Key does not have permission to access this endpoint',
			},
			403,
		),
	);
	await expect(
		client.brilliantdirectories.api.users.listFields({}),
	).rejects.toMatchObject({
		status: 403,
		message:
			'Brilliant Directories HTTP 403: API Key does not have permission to access this endpoint',
	});
});

it('does not expose passwords or signed links from successful member reads', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response({
			status: 'success',
			message: [
				{
					user_id: 42,
					password: 'mock-user-password',
					login_link: 'https://example.com/?token=mock-login',
				},
			],
		}),
	);
	await expect(
		client.brilliantdirectories.api.users.get({ id: 42 }),
	).resolves.toEqual({ status: 'success', message: [{ user_id: 42 }] });
});

it.each(['password', 'api_key', 'password[0]'])(
	'rejects sensitive columns even in filters',
	async (property) => {
		await expect(
			client.brilliantdirectories.api.users.list({
				property,
				property_value: 'text',
			}),
		).rejects.toThrow('Invalid Brilliant Directories column in property');
	},
);

it.each(['', '...'])(
	'preserves error text for empty and punctuation-only values',
	async (property_value) => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			response(
				{
					status: 'error',
					message:
						'Invalid filters: provide a filter value, or omit the filter.',
				},
				400,
			),
		);
		await expect(
			client.brilliantdirectories.api.users.list({
				property: 'first_name',
				property_value,
			}),
		).rejects.toThrow(
			'Invalid filters: provide a filter value, or omit the filter.',
		);
	},
);

it.each(['brilliantdirectories.com', '!!!'])(
	'redacts a vendor-format or punctuation-only API key',
	async (credential) => {
		const tenant = createCorsair({
			plugins: [brilliantdirectories({ key: credential, siteUrl: origin })],
		});
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			response(
				{
					status: 'error',
					message: `See support@brilliantdirectories.com. Credential: ${credential}.`,
				},
				401,
			),
		);
		await expect(
			tenant.brilliantdirectories.api.users.list({}),
		).rejects.toThrow(
			`See support@${credential === 'brilliantdirectories.com' ? '[REDACTED]' : 'brilliantdirectories.com'}. Credential: [REDACTED].`,
		);
	},
);

it('uses stored site and key first, then fills missing values for the default tenant only', async () => {
	const builder = brilliantdirectories({ key, siteUrl: origin }).keyBuilder as (
		ctx: unknown,
		source: 'endpoint',
	) => Promise<string>;
	const stored = {
		get_api_key: async () => 'mock-stored-key',
		get_site_url: async () => 'https://stored.example.com',
	};
	const get_api_key = async () => null;
	const get_site_url = async () => null;
	await expect(
		builder({ tenantId: 'named', keys: stored }, 'endpoint'),
	).resolves.toBe(
		JSON.stringify({
			key: 'mock-stored-key',
			origin: 'https://stored.example.com',
		}),
	);
	await expect(
		builder(
			{ tenantId: 'default', keys: { get_api_key, get_site_url } },
			'endpoint',
		),
	).resolves.toBe(JSON.stringify({ key, origin }));
	await expect(
		builder(
			{ tenantId: 'default', keys: { ...stored, get_site_url } },
			'endpoint',
		),
	).resolves.toBe(JSON.stringify({ key: 'mock-stored-key', origin }));
	await expect(
		builder(
			{ tenantId: 'named', keys: { ...stored, get_site_url } },
			'endpoint',
		),
	).rejects.toThrow('Set the Brilliant Directories site URL');
});

it('does not attach an API key to a non-public site origin', async () => {
	const plugin = createCorsair({
		plugins: [brilliantdirectories({ key, siteUrl: 'https://127.0.0.1' })],
	});
	await expect(plugin.brilliantdirectories.api.users.list({})).rejects.toThrow(
		'public HTTPS origin',
	);
});

it('supports form-specific album fields and legacy filter comparisons', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response([]))
		.mockResolvedValueOnce(response({ status: 'success', total: 0 }));
	await client.brilliantdirectories.api.albums.listFields({
		form_name: 'my-listings-form',
	});
	await client.brilliantdirectories.api.users.count({
		property: 'user_id',
		property_operator: 'gt',
		property_value: '12',
	});
	expect(
		new URL(String(transport.mock.calls[0]?.[0])).searchParams.get('form_name'),
	).toBe('my-listings-form');
	expect(
		new URL(String(transport.mock.calls[1]?.[0])).searchParams.get(
			'property_operator',
		),
	).toBe('gt');
});

it('sends a price-only plan update and rejects a null lead price without a documented wire encoding', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ status: 'success', message: {} }));
	await client.brilliantdirectories.api.memberships.update({
		subscription_id: 4,
		monthly_amount: 14.99,
	});
	await expect(
		endpoint('memberships.update')(
			{ key: JSON.stringify({ key, origin }) } as BrilliantdirectoriesContext,
			{ subscription_id: 4, lead_price: null },
		),
	).rejects.toThrow('Invalid input');
	expect(String(transport.mock.calls[0]?.[1]?.body)).toBe(
		'monthly_amount=14.99&subscription_id=4',
	);
	expect(transport).toHaveBeenCalledTimes(1);
});

it('accepts an email template ID and flattens substitution fields without overriding the recipient', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ status: 'success', message: 'Sent' }));
	const args = {
		user_id: '101',
		email_template_id: '42',
		variables: { reference: 'CA-42' },
	};
	await client.brilliantdirectories.api.users.sendTemplate(args);
	expect(
		Object.fromEntries(
			new URLSearchParams(String(transport.mock.calls[0]?.[1]?.body)),
		),
	).toEqual({
		user_id: '101',
		email_template_id: '42',
		reference: 'CA-42',
	});
	await expect(
		client.brilliantdirectories.api.users.sendTemplate({
			...args,
			variables: { user_id: 'other' },
		}),
	).rejects.toThrow(/variable name/);
	expect(transport).toHaveBeenCalledTimes(1);
});

it('omits review credentials and redacts a numeric API key echo', async () => {
	const directory = createCorsair({
		plugins: [
			brilliantdirectories({
				key: '792101',
				siteUrl: 'https://directory.example.com',
			}),
		],
	});
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response({
			status: 'success',
			message: [
				{
					review_id: 792101450,
					review_token: 'mock-review-token',
					cookie: 'mock-cookie',
					echo: 792101,
				},
			],
		}),
	);
	await expect(
		directory.brilliantdirectories.api.reviews.list({}),
	).resolves.toEqual({
		status: 'success',
		message: [{ review_id: 792101450, echo: '[REDACTED]' }],
	});
});

it('sends documented sort, seed and OR-clause fields on lists', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ status: 'success', message: [] }));
	await client.brilliantdirectories.api.users.list({
		property: ['state_code', 'state_code'],
		property_value: ['CA', 'TX'],
		property_operator: ['OR', 'OR'],
		order_type: 'RAND',
		seed: 42,
	});
	const { searchParams } = new URL(String(transport.mock.calls[0]?.[0]));
	expect(searchParams.getAll('property_operator[]')).toEqual(['OR', 'OR']);
	expect(searchParams.get('order_type')).toBe('RAND');
	expect(searchParams.get('seed')).toBe('42');
});
