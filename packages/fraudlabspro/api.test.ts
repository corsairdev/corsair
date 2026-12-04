import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { FraudLabsProAPIError } from './client';
import { fraudlabspro } from './index';

const apiKey = process.env.FRAUDLABSPRO_API_KEY;
if (!apiKey) {
	console.warn(
		'Skipping FraudLabs Pro live smoke tests: FRAUDLABSPRO_API_KEY is not set.',
	);
}
const describeIfKey = apiKey ? describe : describe.skip;
const paidIt = process.env.FRAUDLABSPRO_TEST_PAID_READS === '1' ? it : it.skip;

describeIfKey('fraudlabspro live API', () => {
	let corsair: ReturnType<typeof createCorsair>;
	let cleanup: (() => void) | undefined;

	beforeAll(async () => {
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'fraudlabspro', 'default');
		corsair = createCorsair({
			plugins: [fraudlabspro({ key: apiKey })],
			database: testDb.db,
			kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
		});
		cleanup = testDb.cleanup;
	});

	afterAll(() => {
		cleanup?.();
	});

	it('sends a sandbox verification and checks the otp', async () => {
		const sent = await corsair.fraudlabspro.api.verification.send({
			tel: '+11',
			mesg: 'Your verification code is <otp>.',
			country_code: 'US',
		});
		expect((sent.tran_id ?? '').length).toBeGreaterThan(0);

		const verified = await corsair.fraudlabspro.api.verification.getResult({
			tran_id: sent.tran_id ?? '',
			otp: '123456',
		});
		expect(verified.result).toBe('Y');
	});

	let orderId: string;
	it('screens a synthetic order', async () => {
		const screened = await corsair.fraudlabspro.api.orders.screen({
			ip: '192.0.2.10',
			user_order_id: 'CS-LIVE-01',
			amount: 19.99,
			quantity: 1,
			currency: 'USD',
			items: [
				{
					sku: 'SKU-LIVE-1',
					quantity: 1,
					price: 19.99,
					type: 'physical',
					name: 'Test Item',
				},
			],
		});
		expect((screened.fraudlabspro_id ?? '').length).toBeGreaterThan(0);
		expect(['APPROVE', 'REVIEW', 'REJECT']).toContain(
			screened.fraudlabspro_status,
		);

		orderId = screened.fraudlabspro_id ?? '';
	});

	paidIt('retrieves the screened order and submits feedback', async () => {
		expect(orderId).toBeTruthy();
		const fetched = await corsair.fraudlabspro.api.orders.getResult({
			id: orderId,
		});
		expect(fetched.fraudlabspro_id).toBe(orderId);

		const fb = await corsair.fraudlabspro.api.orders.feedback({
			id: orderId,
			action: 'IGNORE',
			note: 'Corsair live smoke test',
		});
		expect(fb.fraudlabspro_id).toBe(orderId);
	});

	paidIt('rejects a missing order id as not found', async () => {
		let caught: FraudLabsProAPIError | undefined;
		try {
			await corsair.fraudlabspro.api.orders.getResult({
				id: '20200101-NONEXIST',
			});
		} catch (error) {
			if (!(error instanceof FraudLabsProAPIError)) throw error;
			caught = error;
		}
		if (!caught) throw new Error('expected FraudLabsProAPIError');
		expect(caught.isNotFound).toBe(true);
		expect(caught.errorCode).toBe(10011);
	});
});
