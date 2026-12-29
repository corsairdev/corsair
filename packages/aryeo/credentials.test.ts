import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { aryeo } from './index';

const mock = () =>
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		Response.json({
			status: 'success',
			data: [
				{
					object: 'ORDER',
					id: '00000000-0000-4000-8000-000000000000',
					identifier: 'Order #2',
					number: 100,
					title: 'Order #100',
					status: 'GHOST',
					order_status: 'OPEN',
					is_ghost: true,
					fulfilled_at: '2021-06-30T20:30:00Z',
					fulfillment_status: 'FULFILLED',
					payment_status: 'PAID',
					internal_notes: 'Hey there notes!',
					currency: 'USD',
					total_amount: 2099,
					payment_url:
						'https://www.aryeo.com/v2/stripe/checkout/order/00000000-0000-4000-8000-000000000000?pageType=order',
					status_url:
						'https://www.aryeo.com/orders/00000000-0000-4000-8000-000000000000/status',
					invoice_url:
						'https://app.aryeo.test/orders/00000000-0000-4000-8000-000000000000/invoice/download',
					downloads_allowed: true,
					payments_allowed: true,
					address: {},
					customer: {},
					customer_group: {},
					listing: {},
					order_form: {},
					discounts: [],
					tags: [],
					items: [],
					custom_items: [],
					appointments: [],
					unconfirmed_appointments: [],
					created_at: '2021-06-30T20:30:00Z',
					updated_at: '2021-06-30T20:30:00Z',
					custom_fields: [],
					taxes: [],
					booking_limits: {},
					filter_by_square_feet: true,
					filter_by_list_price: true,
					scheduling_assignment_strategy: 'RECOMMENDED',
					balance_amount: 2099,
					total_tax_amount: 2099,
					total_discount_amount: 2099,
					payments: [],
				},
			],
			meta: {
				total: 50,
				per_page: 15,
				current_page: 1,
				last_page: 4,
				from: 1,
				to: 15,
				path: 'https://api.aryeo.com/v1/{path}',
				links: [{}],
			},
			links: {
				first: 'https://api.aryeo.com/v1/{path}?page=1',
				last: 'https://api.aryeo.com/v1/{path}?page=10',
				prev: 'https://api.aryeo.com/v1/{path}?page=2',
				next: 'https://api.aryeo.com/v1/{path}?page=3',
			},
			timestamp: '2021-06-30T20:30:00Z',
		}),
	);
const sent = (spy: ReturnType<typeof mock>) =>
	new Headers(spy.mock.calls.at(-1)![1]?.headers).get('Authorization');

it('sends the key from the options and prefers a stored one', async () => {
	const db = createTestDatabase();
	const spy = mock();
	try {
		await createIntegrationAndAccount(db.db, 'aryeo', 'default');
		const app = createCorsair({
			plugins: [aryeo({ key: 'option' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.aryeo.issue_new_dek();
		await app.aryeo.keys.issue_new_dek();
		await app.aryeo.api.orders.list({
			payment_status: 'UNPAID',
			per_page: 25,
			page: 1,
		});
		expect(sent(spy)).toBe('Bearer option');
		await app.aryeo.keys.set_api_key('stored');
		await app.aryeo.api.orders.list({
			payment_status: 'UNPAID',
			per_page: 25,
			page: 1,
		});
		expect(sent(spy)).toBe('Bearer stored');
	} finally {
		db.cleanup();
	}
});
it.each<{ key?: string }>([{}, { key: '' }, { key: 'bad key' }])(
	'refuses %j before a request',
	async (options) => {
		const spy = mock();
		const app = createCorsair({ plugins: [aryeo(options)] });
		await expect(
			app.aryeo.api.orders.list({
				payment_status: 'UNPAID',
				per_page: 25,
				page: 1,
			}),
		).rejects.toThrow('auth-missing');
		expect(spy).not.toHaveBeenCalled();
	},
);
