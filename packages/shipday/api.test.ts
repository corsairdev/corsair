// Optional live smoke read against Shipday API.
// Skipped unless LIVE_TEST=1 and SHIPDAY_API_KEY are set.
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { shipday } from './index';

const apiKey = process.env.SHIPDAY_API_KEY;
const shouldRun = process.env.LIVE_TEST === '1' && Boolean(apiKey);
if (!shouldRun) {
	console.warn(
		'Skipping Shipday live test: set LIVE_TEST=1 and SHIPDAY_API_KEY to run.',
	);
}
const live = shouldRun ? describe : describe.skip;

live('Shipday API live smoke read', () => {
	let cleanup: () => void;
	let corsair: ReturnType<typeof createCorsair>;

	beforeAll(async () => {
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'shipday', 'default');
		corsair = createCorsair({
			plugins: [shipday({ key: apiKey })],
			database: testDb.db,
			kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
		});
		cleanup = testDb.cleanup;
	});

	afterAll(() => {
		cleanup?.();
	});

	it('lists active orders and carriers', async () => {
		const orders = await corsair.shipday.api.orders.list({});
		expect(Array.isArray(orders)).toBe(true);

		const carriers = await corsair.shipday.api.carriers.list({});
		expect(Array.isArray(carriers)).toBe(true);
	});

	// One order to our own test number and address, never assigned to a driver,
	// deleted again at the end.
	it('creates, reads, edits and deletes an order', async () => {
		const orderNumber = `corsair-plugin-test-${Date.now()}`;
		const base = {
			customerName: 'Corsair Plugin Test',
			customerAddress: '1 Market St, San Francisco, CA 94105',
			customerEmail: 'pranay+shipday-test@corsair.dev',
			customerPhoneNumber: '+16282569603',
			restaurantName: 'Corsair Plugin Test Kitchen',
			restaurantAddress: '100 Pine St, San Francisco, CA 94111',
		};
		const created = await corsair.shipday.api.orders.create({
			orderNumber,
			...base,
		});
		const orderId = created.orderId;
		expect(typeof orderId).toBe('number');
		try {
			const found = await corsair.shipday.api.orders.get({ orderNumber });
			expect(found[0]?.orderId).toBe(orderId);
			const updated = await corsair.shipday.api.orders.update({
				orderId: orderId as number,
				orderNo: orderNumber,
				...base,
				deliveryInstruction: 'corsair live test edit',
			});
			expect(updated.success).toBe(true);
			await corsair.shipday.api.orders.setReadyToPickup({
				orderId: orderId as number,
				readyToPickup: true,
			});
			const estimates = await corsair.shipday.api.onDemand.estimate({
				orderId: orderId as number,
			});
			expect(Array.isArray(estimates)).toBe(true);
			const details = await corsair.shipday.api.onDemand.getDetails({
				orderId: orderId as number,
			});
			expect(details).toBeNull();
		} finally {
			await corsair.shipday.api.orders.delete({ orderId: orderId as number });
		}
	});
});
