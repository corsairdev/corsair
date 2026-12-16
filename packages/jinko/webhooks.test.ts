import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { jinko } from './index';
import { verifyJinkoWebhook } from './webhooks';

const sample = {
	event: 'booking.completed',
	booking_ref: 'JNK-SAMPLE',
	trip_id: '8200',
	occurred_at: '2027-06-02T08:00:00Z',
	event_id: 'evt_example',
	livemode: false,
};
const envelope = JSON.stringify({
	...sample,
	data: {
		customer_emails: [{ to: 'traveler@example.com' }],
		manage_booking_url: 'https://example.com/booking?m=placeholder',
	},
});
function sign(secret: string, timestamp = Math.round(Date.now() / 1000)) {
	return {
		'X-Jinko-Signature':
			'sha256=' +
			createHmac('sha256', secret)
				.update(timestamp + '.' + envelope)
				.digest('hex'),
		'X-Jinko-Timestamp': String(timestamp),
		'X-Jinko-Event-Id': sample.event_id,
	};
}

it('rejects an altered body or expired webhook timestamp', () => {
	expect(verifyJinkoWebhook(envelope, sign('mock-secret'), 'mock-secret')).toBe(
		true,
	);
	expect(
		verifyJinkoWebhook(envelope + ' ', sign('mock-secret'), 'mock-secret'),
	).toBe(false);
	expect(
		verifyJinkoWebhook(
			envelope,
			sign('mock-secret', Math.floor(Date.now() / 1000) - 601),
			'mock-secret',
		),
	).toBe(false);
});

it('routes with a separate callback account and authenticates each tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'jinko', 'harbor');
		const received = jest.fn();
		const corsair = createCorsair({
			plugins: [
				jinko({
					webhookHooks: {
						bookings: {
							received: {
								after: async (_ctx, out) => {
									received(out.data);
								},
							},
						},
					},
				}),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		const one = corsair.withTenant('harbor').jinko.keys;
		const two = corsair.withTenant('ridge').jinko.keys;
		await one.issue_new_dek();
		await two.issue_new_dek();
		await one.set_webhook_account_id('harbor-webhook');
		await two.set_webhook_account_id('ridge-webhook');
		await one.set_webhook_signature('mock-first-signing');
		await two.set_webhook_signature('mock-second-signing');
		await expect(
			processWebhook(corsair, sign('mock-first-signing'), envelope, {
				account: 'harbor-webhook',
			}),
		).resolves.toMatchObject({ response: { success: true } });
		await expect(
			processWebhook(corsair, sign('mock-first-signing'), envelope, {
				account: 'ridge-webhook',
			}),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		expect(received.mock.calls).toEqual([[sample]]);
	} finally {
		db.cleanup();
	}
});
