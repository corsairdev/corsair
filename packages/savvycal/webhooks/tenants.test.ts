import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { savvycal } from '../index';
import { verifySavvycalSignature } from './index';

const kek = '0123456789abcdef0123456789abcdef';
const subscriptions = {
	first: {
		id: 'wh_01J5KC8V1MKRFGT8V2WD9Y8H6X',
		secret: 'first-savvycal-test-secret',
	},
	second: {
		id: 'wh_01J5KC8V1MKRFGT8V2WD9Y8H6Y',
		secret: 'second-savvycal-test-secret',
	},
};
const created = {
	id: 'payload_7RDQF0G5VT8PAV4ERN90B5Q27Y',
	occurred_at: '2024-01-15T10:30:00Z',
	payload: { id: 'event_01KKGY70MFPCECSQ6KM6FMDPC3' },
	type: 'event.created',
	version: '2020-11-18',
};

function delivery(payload: unknown, id: string, secret: string) {
	const body = JSON.stringify(payload, null, 2);
	const signed = createHmac('sha256', secret)
		.update(body)
		.digest('hex')
		.toUpperCase();
	return {
		headers: {
			'content-type': 'application/json',
			'x-savvycal-signature': `sha256=${signed}`,
			'x-savvycal-webhook-id': id,
		},
		body,
	};
}

it('checks the original bytes and accepts the uppercase hex used by SavvyCal', () => {
	const result = delivery(
		created,
		subscriptions.first.id,
		subscriptions.first.secret,
	);
	expect(
		verifySavvycalSignature(
			result.headers,
			result.body,
			subscriptions.first.secret,
		),
	).toBe(true);
	expect(
		verifySavvycalSignature(
			result.headers,
			`${result.body}\n`,
			subscriptions.first.secret,
		),
	).toBe(false);
	expect(
		verifySavvycalSignature(
			{
				...result.headers,
				'X-SavvyCal-Signature': result.headers['x-savvycal-signature'],
			},
			result.body,
			subscriptions.first.secret,
		),
	).toBe(false);
});

it('selects the connected account from the webhook ID and rejects a different account key', async () => {
	const testDb = createTestDatabase();
	try {
		await createIntegrationAndAccount(testDb.db, 'savvycal', 'first');
		const now = new Date();
		await testDb.db
			.insertInto('corsair_accounts')
			.values({
				id: 'savvycal-account-second',
				tenant_id: 'second',
				integration_id: 'savvycal-integration',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [savvycal()],
			database: testDb.db,
			multiTenancy: true,
			kek,
		});
		for (const [tenant, subscription] of Object.entries(subscriptions)) {
			const keys = corsair.withTenant(tenant).savvycal.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_id(subscription.id);
			await keys.set_webhook_signature(subscription.secret);
		}
		const first = delivery(
			created,
			subscriptions.first.id,
			subscriptions.first.secret,
		);
		const second = delivery(
			{ ...created, type: 'event.canceled' },
			subscriptions.second.id,
			subscriptions.second.secret,
		);
		await expect(
			processWebhook(corsair, first.headers, first.body),
		).resolves.toMatchObject({
			action: 'events.created',
			response: { success: true },
		});
		await expect(
			processWebhook(corsair, second.headers, second.body),
		).resolves.toMatchObject({
			action: 'events.canceled',
			response: { success: true },
		});
		const wrong = delivery(
			created,
			subscriptions.first.id,
			subscriptions.second.secret,
		);
		await expect(
			processWebhook(corsair, wrong.headers, wrong.body),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	} finally {
		testDb.cleanup();
	}
});

it('dispatches a trusted Hub retry without the original signing headers', async () => {
	const corsair = createCorsair({ plugins: [savvycal()] });
	await expect(
		processWebhook(
			corsair,
			{ 'content-type': 'application/json' },
			JSON.stringify(created),
			undefined,
			{ plugin: 'savvycal', hubVerified: true },
		),
	).resolves.toMatchObject({
		action: 'events.created',
		response: { success: true },
	});
});
