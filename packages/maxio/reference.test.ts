import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { maxioEndpointsNested as endpoints } from './endpoints/catalog';
import type { MaxioContext } from './index';
import { maxio } from './index';

const key = 'mock-maxio-site-key';
const basic = (value: string) =>
	`Basic ${Buffer.from(`${value}:x`).toString('base64')}`;
const customer = {
	customer: {
		id: 29,
		first_name: 'John',
		last_name: 'Doe',
		email: 'john@example.com',
		organization: 'Acme',
	},
};

function response(body: unknown, status = 200) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});
}
function ctx(): MaxioContext {
	return {
		key,
		options: { site: 'acme' },
		endpoints: {},
		db: {},
		$getAccountId: async () => 'test-account',
	} as unknown as MaxioContext;
}

it('pages through customers using the official Maxio SDK wire query names', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response([customer]))
		.mockResolvedValueOnce(response([]));
	await expect(
		endpoints.customers.list(ctx(), { page: 1, per_page: 1 }),
	).resolves.toEqual([customer]);
	await endpoints.customers.list(ctx(), { page: 2, per_page: 1 });
	expect(
		fetcher.mock.calls.map(([url, init]) => [
			String(url),
			init?.method,
			new Headers(init?.headers).get('Authorization'),
		]),
	).toEqual([
		[
			'https://acme.chargify.com/customers.json?page=1&per_page=1',
			'GET',
			basic(key),
		],
		[
			'https://acme.chargify.com/customers.json?page=2&per_page=1',
			'GET',
			basic(key),
		],
	]);
});

it('routes credentials and account settings per field when a database is configured', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'maxio');
		const c = createCorsair({
			plugins: [maxio({ key, site: 'acme', region: 'eu' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const { keys } = c.maxio;
		await keys.issue_new_dek();
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response([customer]))
			.mockResolvedValueOnce(response([customer]))
			.mockResolvedValueOnce(response([customer]));
		expect(await keys.get_api_key()).toBeNull();
		await c.maxio.api.customers.list({});
		await keys.set_api_key('mock-maxio-stored');
		await keys.set_site('billing');
		await keys.set_region('us');
		await c.maxio.api.customers.list({});
		await keys.set_site(null);
		await keys.set_region(null);
		await c.maxio.api.customers.list({});
		expect(
			fetcher.mock.calls.map(([url, init]) => [
				String(url),
				new Headers(init?.headers).get('Authorization'),
			]),
		).toEqual([
			['https://acme.ebilling.maxio.com/customers.json', basic(key)],
			[
				'https://billing.chargify.com/customers.json',
				basic('mock-maxio-stored'),
			],
			[
				'https://acme.ebilling.maxio.com/customers.json',
				basic('mock-maxio-stored'),
			],
		]);
	} finally {
		db.cleanup();
	}
});

it('sends the Maxio customer envelope and a reusable uniqueness token', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(customer, 201));
	const body = {
		customer: {
			first_name: 'John',
			last_name: 'Doe',
			email: 'john@example.com',
		},
	};
	await expect(
		endpoints.customers.create(ctx(), {
			...body,
			uniqueness_token: 'customer-acme-29',
		}),
	).resolves.toEqual(customer);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		'https://acme.chargify.com/customers.json?uniqueness_token=customer-acme-29',
	);
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual(body);
});

it('deletes a Maxio customer through the single-record DELETE route', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(undefined, 204));
	await expect(endpoints.customers.delete(ctx(), { id: 29 })).resolves.toEqual({
		success: true,
		status: 204,
	});
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://acme.chargify.com/customers/29.json');
	expect(init?.method).toBe('DELETE');
	expect(init?.body).toBeUndefined();
});

it.each(['', ' ', '-'])(
	'preserves Maxio field errors for empty or punctuation values %j',
	async (value) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				response(
					{ errors: ['First name: cannot be blank.', 'Email: is invalid.'] },
					422,
				),
			);
		await expect(
			endpoints.customers.create(ctx(), {
				customer: { first_name: value, last_name: 'Doe', email: value },
			}),
		).rejects.toThrow(
			'Maxio 422: First name: cannot be blank.; Email: is invalid.',
		);
	},
);

it('refuses unknown keys inside a customer before making a request', async () => {
	await expect(
		endpoints.customers.create(ctx(), {
			customer: {
				first_name: 'John',
				last_name: 'Doe',
				email: 'john@example.com',
				notify_typo: true,
			},
		} as never),
	).rejects.toThrow(/customer: 1 unknown field/);
});

it('scrubs personal identifiers from customer responses', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response({
			customer: {
				...customer.customer,
				vat_number: 'DE123456789',
				entity_identifier_value: 'DE123456789',
			},
		}),
	);
	await expect(endpoints.customers.get(ctx(), { id: 29 })).resolves.toEqual(
		customer,
	);
});

it('returns the usage-violation error with no immediate retry', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(
				'Your request was denied due to a usage violation. You can track this request with support by referencing 92AC.',
				{ status: 429, headers: { 'Content-Type': 'text/plain' } },
			),
		);
	await expect(endpoints.customers.list(ctx(), {})).rejects.toMatchObject({
		status: 429,
		message: expect.stringContaining('usage violation'),
	});
	expect(fetcher).toHaveBeenCalledTimes(1);
});

it('returns the documented browser public key without returning the shared signing key', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response({
			chargify_js_keys: [
				{
					public_key: 'mock-published-browser-key',
					shared_key: 'mock-private-signing-key',
				},
			],
		}),
	);
	await expect(endpoints.sites.list(ctx(), {})).resolves.toEqual({
		chargify_js_keys: [{ public_key: 'mock-published-browser-key' }],
	});
});

it('retries a temporary read limit using Retry-After on the regular transport', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response('Rate limit reached', {
				status: 429,
				headers: { 'Retry-After': '0' },
			}),
		)
		.mockResolvedValueOnce(response([]));
	await expect(endpoints.customers.list(ctx(), {})).resolves.toEqual([]);
	expect(mock).toHaveBeenCalledTimes(2);
});
