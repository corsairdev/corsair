import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { cloudsmith } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

// Two tenants share one webhook endpoint (as on Hub). Each delivery names its
// Cloudsmith workspace (data.namespace, or the User-Agent for a ping); the
// account that stored that workspace gets it and checks the signature with
// its own signature key (X30).

const KEK = '0123456789abcdef0123456789abcdef';
type Tenant = { key: string; workspace: string; secret: string };
const TENANTS: Record<'acme' | 'globex', Tenant> = {
	acme: {
		key: '1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b',
		workspace: 'acme-corp',
		secret: 'acme-cloudsmith-signature-key',
	},
	globex: {
		key: '9f8e7d6c5b4a39281706f5e4d3c2b1a098f7e6d5',
		workspace: 'globex',
		secret: 'globex-cloudsmith-signature-key',
	},
};

function signed(body: string, event: string, tenant: Tenant, signWith: string) {
	return {
		body,
		headers: {
			'content-type': 'application/json; charset=utf-8',
			'user-agent': `Cloudsmith-Webhook/${tenant.workspace}/packages/Wb7nR2kP4sQx`,
			'x-cloudsmith-event': event,
			'x-cloudsmith-id': '3e1f6a2b-8c4d-4f7a-9b0e-5d2c7a1f4e8b',
			'x-cloudsmith-signature': `sha1=${createHmac('sha1', signWith).update(body).digest('hex')}`,
			'x-cloudsmith-version': '1.1562.4',
		},
	};
}

function meta(event: string) {
	const now = new Date().toISOString();
	return {
		attempt_at: now,
		event_at: now,
		event_id: event,
		trigger_id: '3e1f6a2b-8c4d-4f7a-9b0e-5d2c7a1f4e8b',
		webhook_id: 'Wb7nR2kP4sQx',
	};
}

function packageDeleted(tenant: Tenant, signWith = tenant.secret) {
	const body = JSON.stringify({
		data: {
			name: 'checkout-assets',
			version: '1.0.0',
			format: 'raw',
			namespace: tenant.workspace,
			repository: 'packages',
			slug_perm: 'Xk3pQ9rT2vLm',
			status_str: 'Deleted',
		},
		meta: meta('package.deleted'),
	});
	return signed(body, 'package.deleted', tenant, signWith);
}

function ping(tenant: Tenant) {
	const body = JSON.stringify({
		data: { message: 'Ping?' },
		meta: meta('ping'),
	});
	return signed(body, 'ping', tenant, tenant.secret);
}

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'cloudsmith', 'acme');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'cloudsmith-account-globex',
			created_at: now,
			updated_at: now,
			tenant_id: 'globex',
			integration_id: 'cloudsmith-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [cloudsmith()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, tenant] of Object.entries(TENANTS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.cloudsmith.keys.issue_new_dek();
		await scoped.cloudsmith.keys.set_api_key(tenant.key);
		await scoped.cloudsmith.keys.set_workspace(tenant.workspace);
		await scoped.cloudsmith.keys.set_webhook_signature(tenant.secret);
	}
	return { corsair, testDb };
}

afterEach(() => jest.restoreAllMocks());

it('routes package events and pings on one shared endpoint to the tenant that owns the workspace', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const { corsair, testDb } = await twoTenants();
	try {
		for (const tenant of Object.values(TENANTS)) {
			const deleted = packageDeleted(tenant);
			await expect(
				processWebhook(corsair, deleted.headers, deleted.body),
			).resolves.toMatchObject({
				plugin: 'cloudsmith',
				action: 'packages.deleted',
				response: { success: true },
			});
			const pinged = ping(tenant);
			await expect(
				processWebhook(corsair, pinged.headers, pinged.body),
			).resolves.toMatchObject({
				plugin: 'cloudsmith',
				action: 'webhooks.pinged',
				response: { success: true },
			});
		}
		// Deliveries are checked with the stored key alone: no call to Cloudsmith.
		expect(fetch).not.toHaveBeenCalled();
	} finally {
		testDb.cleanup();
	}
});

it("refuses a delivery that names one tenant's workspace but is signed with another's key", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const forged = packageDeleted(TENANTS.acme, TENANTS.globex.secret);
		await expect(
			processWebhook(corsair, forged.headers, forged.body),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	} finally {
		testDb.cleanup();
	}
});
