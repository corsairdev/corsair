import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { deel } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

// Two Deel organizations share one webhook endpoint (as on Hub), with no
// tenant in the URL. Each organization's subscription has its own signing key
// (stored as that account's webhook signature) and each event names its
// organization in `data.meta.organization_id` (stored as the account's
// organization_id). The real key builder reads both through the keys API
// (Y53). Payload shape from developer.deel.com/api/webhooks/introduction.

const KEK = '0123456789abcdef0123456789abcdef';
const TENANTS = {
	harbor: {
		organization: '2b9e6c1a-4d3f-4a8b-9c7e-1f0a2b3c4d5e',
		signingKey: 'whsec_harbor_7c1e93',
	},
	northside: {
		organization: '9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f',
		signingKey: 'whsec_northside_4a2b81',
	},
} as const;

function contractCreated(organization: string): string {
	return JSON.stringify({
		data: {
			meta: {
				event_type: 'contract.created',
				event_type_id: '1d3c5b7a-0f2e-4d6c-8b9a-7e5f3d1c0b2a',
				organization_id: organization,
				organization_name: 'Acme Inc.',
				tracking_id: 'a3264b27f13f4ec2a35d22d1a158db34',
			},
			resource: {
				id: '3kx9m2p',
				title: 'Product Designer',
				type: 'pay_as_you_go_time_based',
				status: 'waiting_for_client_sign',
				created_at: '2025-02-05T15:39:37.912Z',
			},
		},
		timestamp: '2025-02-05T15:39:38.070Z',
	});
}

function signed(body: string, key: string) {
	return {
		'content-type': 'application/json',
		'x-deel-signature': createHmac('sha256', key)
			.update(`POST${body}`)
			.digest('hex'),
	};
}

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'deel', 'harbor');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'deel-account-northside',
			created_at: now,
			updated_at: now,
			tenant_id: 'northside',
			integration_id: 'deel-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [deel({ webhookSecret: 'default-tenant-only-key' })],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	await corsair.keys.deel.issue_new_dek();
	for (const [tenantId, tenant] of Object.entries(TENANTS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.deel.keys.issue_new_dek();
		await scoped.deel.keys.set_organization_id(tenant.organization);
		await scoped.deel.keys.set_webhook_signature(tenant.signingKey);
	}
	return { corsair, testDb };
}

it("routes each organization's event to its tenant and checks that tenant's key", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		for (const tenant of Object.values(TENANTS)) {
			const body = contractCreated(tenant.organization);
			await expect(
				processWebhook(corsair, signed(body, tenant.signingKey), body),
			).resolves.toMatchObject({
				plugin: 'deel',
				action: 'events.event',
				response: { success: true },
			});
		}
	} finally {
		testDb.cleanup();
	}
});

it("refuses an event signed with the other tenant's key or the default tenant's option", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const body = contractCreated(TENANTS.northside.organization);
		for (const key of [TENANTS.harbor.signingKey, 'default-tenant-only-key']) {
			await expect(
				processWebhook(corsair, signed(body, key), body),
			).resolves.toMatchObject({
				plugin: 'deel',
				response: { success: false, statusCode: 401 },
			});
		}
	} finally {
		testDb.cleanup();
	}
});

it("refuses another organization's event for a named tenant, even with a matching signature", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		// One signing key used by both organizations' subscriptions.
		await corsair
			.withTenant('northside')
			.deel.keys.set_webhook_signature(TENANTS.harbor.signingKey);
		const northsideEvent = contractCreated(TENANTS.northside.organization);
		await expect(
			processWebhook(
				corsair,
				signed(northsideEvent, TENANTS.harbor.signingKey),
				northsideEvent,
				{ tenantId: 'harbor' },
			),
		).resolves.toMatchObject({
			plugin: 'deel',
			response: { success: false, statusCode: 403 },
		});
		await expect(
			processWebhook(
				corsair,
				signed(northsideEvent, TENANTS.harbor.signingKey),
				northsideEvent,
			),
		).resolves.toMatchObject({
			plugin: 'deel',
			response: { success: true },
		});
	} finally {
		testDb.cleanup();
	}
});
