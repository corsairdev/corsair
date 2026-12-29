import { createCorsair } from 'corsair/core';
import { pennylane } from './index';

const api = () =>
	createCorsair({ plugins: [pennylane({ key: 'mock-pennylane-token' })] })
		.pennylane.api;
function reply(body: unknown, status = 200, headers?: Record<string, string>) {
	return jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(body === undefined ? undefined : JSON.stringify(body), {
			status,
			headers,
		}),
	);
}

it('follows the vendor customer cursor and sends the selected company header', async () => {
	const cursor = 'dXBkYXRlZF9hdDoxNjc0MTIzNDU2';
	const fetch = reply({
		has_more: true,
		next_cursor: cursor,
		items: [{ id: 42, name: 'My company', customer_type: 'company' }],
	});
	fetch.mockResolvedValueOnce(
		new Response(
			JSON.stringify({ has_more: false, next_cursor: null, items: [] }),
		),
	);
	await expect(
		api().customers.list({ limit: 1, companyId: '12345' }),
	).resolves.toHaveProperty('next_cursor', cursor);
	await expect(
		api().customers.list({ limit: 1, cursor, companyId: '12345' }),
	).resolves.toHaveProperty('items', []);
	const first = fetch.mock.calls[0];
	expect(first?.[0]).toBe(
		'https://app.pennylane.com/api/external/v2/customers?limit=1',
	);
	expect(new Headers(first?.[1]?.headers).get('x-company-id')).toBe('12345');
	expect(new Headers(first?.[1]?.headers).get('authorization')).toBe(
		'Bearer mock-pennylane-token',
	);
	expect(fetch.mock.calls[1]?.[0]).toBe(
		`https://app.pennylane.com/api/external/v2/customers?cursor=${cursor}&limit=1`,
	);
});

it('sends the published company-customer object as the bare JSON body', async () => {
	const fetch = reply({ id: 42, name: 'My company' }, 201);
	const data = {
		customer_type: 'company' as const,
		name: 'My company',
		billing_address: {
			address: '8 rue de la paix',
			postal_code: '75002',
			city: 'Paris',
			country_alpha2: 'FR',
		},
	};
	await expect(api().customers.create({ data })).resolves.toHaveProperty(
		'id',
		42,
	);
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://app.pennylane.com/api/external/v2/customers');
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual(data);
});

it('deletes a webhook subscription and returns its actual empty success status', async () => {
	const fetch = reply(undefined, 204);
	await expect(api().webhookSubscriptions.delete({ id: 123 })).resolves.toEqual(
		{ success: true, status: 204 },
	);
	expect(fetch.mock.calls[0]).toEqual([
		'https://app.pennylane.com/api/external/v2/webhook_subscriptions/123',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	]);
});

it.each(['', ' ', '-'])(
	'preserves a Pennylane error reason for punctuation-only product text (%j)',
	async (label) => {
		reply({ message: 'Product label cannot be blank.' }, 422);
		await expect(
			api().products.create({
				label,
				price_before_tax: '100.00',
				vat_rate: 'FR_200',
			}),
		).rejects.toMatchObject({
			status: 422,
			message: 'Pennylane 422: Product label cannot be blank.',
		});
	},
);

it('rejects a privacy-sensitive filter before it can reach the vendor', async () => {
	await expect(
		api().customers.list({
			filter: '[{"field":"iban","operator":"eq","value":"mock-bank-account"}]',
		}),
	).rejects.toThrow(/supported field/);
});

it('sends a documented registration-number filter and redacts its value from errors', async () => {
	const reg = '123456789';
	const filter = JSON.stringify([
		{ field: 'reg_no', operator: 'eq', value: reg },
	]);
	const fetch = reply(
		{
			detail: [
				{ loc: ['query', reg], msg: 'Unrecognized registration number.' },
			],
		},
		422,
	);
	const error = await api()
		.customers.list({ filter })
		.catch((failure: unknown) => failure);
	expect(error).toMatchObject({
		status: 422,
		message: expect.stringContaining('Unrecognized registration number.'),
	});
	expect(JSON.stringify(error)).not.toContain(reg);
	expect(
		new URL(String(fetch.mock.calls[0]?.[0])).searchParams.get('filter'),
	).toBe(filter);
});
