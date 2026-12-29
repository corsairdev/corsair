import { createCorsair } from 'corsair/core';
import { fortnox } from './index';

const api = () =>
	createCorsair({ plugins: [fortnox({ key: 'fortnox-mock-access' })] }).fortnox
		.api;
function reply(body: unknown, status = 200) {
	return jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(body === undefined ? undefined : JSON.stringify(body), {
			status,
		}),
	);
}

it('follows the next Fortnox page and returns the MetaInformation envelope', async () => {
	const fetch = reply({
		MetaInformation: {
			'@CurrentPage': 1,
			'@TotalPages': 2,
			'@TotalResources': 2,
		},
		Customers: [{ CustomerNumber: '1', Name: 'Example Business AB' }],
	});
	fetch.mockResolvedValueOnce(
		new Response(
			JSON.stringify({
				MetaInformation: {
					'@CurrentPage': 2,
					'@TotalPages': 2,
					'@TotalResources': 2,
				},
				Customers: [{ CustomerNumber: '2', Name: 'Another Business AB' }],
			}),
		),
	);
	await expect(
		api().customers.list({ page: 1, limit: 1 }),
	).resolves.toHaveProperty('MetaInformation.@CurrentPage', 1);
	await expect(
		api().customers.list({ page: 2, limit: 1 }),
	).resolves.toHaveProperty('Customers.0.CustomerNumber', '2');
	for (const [index, [url, init]] of fetch.mock.calls.entries()) {
		expect(String(url)).toMatch(/^https:\/\/api\.fortnox\.se\/3\/customers\?/);
		expect(new URL(String(url)).searchParams.get('page')).toBe(
			String(index + 1),
		);
		expect(new URL(String(url)).searchParams.get('limit')).toBe('1');
		expect(init?.method).toBe('GET');
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Bearer fortnox-mock-access',
		);
	}
});

it('posts the InvoicePayment wrapper with a numeric invoice number', async () => {
	const fetch = reply(
		{
			InvoicePayment: {
				Number: '1',
				InvoiceNumber: 1001,
				Amount: 100,
				PaymentDate: '2020-06-30',
			},
		},
		201,
	);
	const data = {
		InvoicePayment: {
			InvoiceNumber: 1001,
			Amount: 100,
			PaymentDate: '2020-06-30',
		},
	};
	await expect(api().invoicePayments.create(data)).resolves.toHaveProperty(
		'InvoicePayment.Number',
		'1',
	);
	const [url, req] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://api.fortnox.se/3/invoicepayments');
	expect(req?.method).toBe('POST');
	expect(JSON.parse(String(req?.body))).toEqual(data);
});

it('deletes a customer without a body', async () => {
	const fetch = reply(undefined, 204);
	await expect(
		api().customers.delete({ CustomerNumber: '1' }),
	).resolves.toEqual({ success: true, status: 204 });
	expect(fetch.mock.calls[0]).toEqual([
		'https://api.fortnox.se/3/customers/1',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	]);
});

it.each(['', ' ', '-'])(
	'preserves the ErrorInformation message for punctuation-only notes (%j)',
	async (Comments) => {
		reply(
			{
				ErrorInformation: {
					Error: 1,
					Message: 'A required field is missing.',
					Code: 2000089,
				},
			},
			400,
		);
		await expect(
			api().customers.create({
				Customer: { Name: 'Example Business AB', Comments },
			}),
		).rejects.toMatchObject({
			status: 400,
			message: 'Fortnox 400: A required field is missing. (2000089)',
		});
	},
);

it('uses HTTP Basic and a form body to refresh a named account', async () => {
	const fetch = reply({
		access_token: 'mock-refreshed-fortnox',
		refresh_token: 'mock-rotated-fortnox',
		expires_in: 3600,
	});
	const keyBuilder = fortnox().keyBuilder;
	if (!keyBuilder) throw new Error('Fortnox key builder missing');
	const keys = {
		get_integration_credentials: async () => ({
			client_id: 'local-app',
			client_secret: 'mock-app-secret',
		}),
		get_access_token: async () => null,
		get_expires_at: async () => null,
		get_refresh_token: async () => 'mock-refresh',
		set_access_token: jest.fn(),
		set_expires_at: jest.fn(),
		set_refresh_token: jest.fn(),
		set_scope: jest.fn(),
	};
	const ctx = {
		authType: 'oauth_2',
		tenantId: 'custom-books',
		keys,
	} as unknown as Parameters<typeof keyBuilder>[0];
	await expect(keyBuilder(ctx, 'endpoint')).resolves.toBe(
		'mock-refreshed-fortnox',
	);
	const [url, req] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://apps.fortnox.se/oauth-v1/token');
	expect(new Headers(req?.headers).get('authorization')).toBe(
		`Basic ${Buffer.from('local-app:mock-app-secret').toString('base64')}`,
	);
	expect(Object.fromEntries(new URLSearchParams(String(req?.body)))).toEqual({
		grant_type: 'refresh_token',
		refresh_token: 'mock-refresh',
	});
});
