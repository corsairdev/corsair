import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mollie } from './index';

// Two tenants, each with its own Mollie signing secret stored through the keys API and read by
// the plugin's real key builder (Y23, Y53). Mollie's event names the entity, not the account, so
// a delivery can't be routed by its body: each account's subscription uses its own webhook URL
// with `?tenantId=`. A delivery with no tenant runs as the default tenant, which holds neither
// secret here.

const KEK = '0123456789abcdef0123456789abcdef';
const SECRETS = {
	harbor: 'VpQ3WukU6uSCGQ8TPTD3WPDpac3GyNEj',
	northside: 'Qm7Xr2Lk9Wb4Tz8Np3Hc6Vd1Fs5Gy0Ja',
} as const;

function delivery(secret: string) {
	const body = JSON.stringify({
		resource: 'event',
		id: 'event_GvJ8WHrp5isUdRub9CJyH',
		type: 'payment.paid',
		entityId: 'tr_5B8cwPMGnU6qLbRvo7qEZo',
		createdAt: '2024-12-09T14:02:31.0Z',
		_links: {
			self: {
				href: 'https://api.mollie.com/v2/events/event_GvJ8WHrp5isUdRub9CJyH',
				type: 'application/hal+json',
			},
		},
	});
	return {
		headers: {
			'content-type': 'application/json',
			'x-mollie-signature': `sha256=${createHmac('sha256', secret).update(body).digest('hex')}`,
		},
		body,
	};
}

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'mollie', 'harbor');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'mollie-account-northside',
			created_at: now,
			updated_at: now,
			tenant_id: 'northside',
			integration_id: 'mollie-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [mollie()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, secret] of Object.entries(SECRETS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.mollie.keys.issue_new_dek();
		// The shape webhooks.create stores: subscription id -> secret.
		await scoped.mollie.keys.set_webhook_signature(
			JSON.stringify({ [`hook_${tenantId}`]: secret }),
		);
	}
	return { corsair, testDb };
}

it("checks each tenant's delivery with that tenant's stored secret", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		for (const [tenantId, secret] of Object.entries(SECRETS)) {
			const { headers, body } = delivery(secret);
			await expect(
				processWebhook(corsair, headers, body, { tenantId }),
			).resolves.toMatchObject({
				plugin: 'mollie',
				action: 'payment.paid',
				response: { success: true },
			});
		}
	} finally {
		testDb.cleanup();
	}
});

it("refuses one tenant's delivery sent to the other tenant", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const { headers, body } = delivery(SECRETS.northside);
		const result = await processWebhook(corsair, headers, body, {
			tenantId: 'harbor',
		});
		expect(result).toMatchObject({
			plugin: 'mollie',
			response: { success: false, statusCode: 401 },
		});
	} finally {
		testDb.cleanup();
	}
});

it('never accepts a delivery with no tenant in its URL for either tenant', async () => {
	const { corsair, testDb } = await twoTenants();
	// Core logs the handler's AuthMissingError: the default tenant has no webhook secret.
	const logged = jest.spyOn(console, 'error').mockImplementation(() => {});
	try {
		for (const secret of Object.values(SECRETS)) {
			const { headers, body } = delivery(secret);
			const result = await processWebhook(corsair, headers, body);
			expect(result).toMatchObject({
				plugin: 'mollie',
				response: { success: false },
			});
		}
		expect(String(logged.mock.calls[0]?.[1])).toContain(
			'auth-missing:mollie:webhook_signature',
		);
	} finally {
		logged.mockRestore();
		testDb.cleanup();
	}
});
