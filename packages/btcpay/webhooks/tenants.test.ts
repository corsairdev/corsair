import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { btcpay } from '../index';

// Two tenants on two BTCPay Servers share one webhook URL (no ?tenantId=). Each delivery names its
// store, and the tenant whose stored store_id matches checks it with its own secret.

const KEK = '0123456789abcdef0123456789abcdef';
const TENANTS = {
	harbor: {
		server: 'https://pay.harborroasters.com',
		store: '9CiNzKoANXxmk5ayZngSXrHTiVvvgCrwrpFQd4m2K776',
		secret: 'harbor-webhook-secret-2026',
	},
	northside: {
		server: 'https://btcpay.northside.example.org/shop',
		store: '4FzW8kQmT2vL9nXr6sYbC3dE1aGh7JpU5oKi2MnB8vRt',
		secret: 'northside-webhook-secret-2026',
	},
};

function delivery(store: string, secret: string) {
	const body = JSON.stringify({
		deliveryId: 'Dl6nR2kQ9vX4mL8sT1wZ7b',
		webhookId: 'Fy9b1VS5WKnmGu5xpT67pL',
		isRedelivery: false,
		type: 'InvoiceSettled',
		timestamp: 1796660000,
		storeId: store,
		invoiceId: 'Bt8hZyTyVNr7oWyuN9bm6a',
		metadata: {},
	});
	return {
		headers: {
			'content-type': 'application/json',
			'btcpay-sig': `sha256=${createHmac('sha256', secret).update(body).digest('hex')}`,
		},
		body,
	};
}

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'btcpay', 'harbor');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'btcpay-account-northside',
			created_at: now,
			updated_at: now,
			tenant_id: 'northside',
			integration_id: 'btcpay-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [btcpay()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, tenant] of Object.entries(TENANTS)) {
		const keys = corsair.withTenant(tenantId).btcpay.keys;
		await keys.issue_new_dek();
		await keys.set_api_key(`${tenantId}0b7c2e9a41d0f3c58e6a1b9d24f7c0e3a`);
		await keys.set_server_url(tenant.server);
		await keys.set_store_id(tenant.store);
		await keys.set_webhook_signature(tenant.secret);
	}
	return { corsair, testDb };
}

afterEach(() => jest.restoreAllMocks());

it("routes each delivery to the tenant of the store it names, checked with that tenant's secret", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		for (const tenant of Object.values(TENANTS)) {
			const { headers, body } = delivery(tenant.store, tenant.secret);
			await expect(
				processWebhook(corsair, headers, body),
			).resolves.toMatchObject({
				plugin: 'btcpay',
				action: 'invoices.settled',
				response: { success: true },
			});
		}
	} finally {
		testDb.cleanup();
	}
});

it("refuses a delivery that names one tenant's store but is signed with the other's secret", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const { headers, body } = delivery(
			TENANTS.harbor.store,
			TENANTS.northside.secret,
		);
		await expect(processWebhook(corsair, headers, body)).resolves.toMatchObject(
			{
				plugin: 'btcpay',
				response: { success: false, statusCode: 401 },
			},
		);
	} finally {
		testDb.cleanup();
	}
});

it("sends each tenant's calls to its own server with its own key", async () => {
	const { corsair, testDb } = await twoTenants();
	const sent: { url: string; authorization: string | null }[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		sent.push({
			url: String(input),
			authorization: new Headers(init?.headers).get('authorization'),
		});
		return new Response(JSON.stringify({ id: 'x', name: 'Store' }), {
			status: 200,
			headers: { 'content-type': 'application/json' },
		});
	});
	try {
		for (const [tenantId, tenant] of Object.entries(TENANTS)) {
			await corsair
				.withTenant(tenantId)
				.btcpay.api.stores.get({ storeId: tenant.store });
		}
		expect(sent).toEqual([
			{
				url: `https://pay.harborroasters.com/api/v1/stores/${TENANTS.harbor.store}`,
				authorization: 'token harbor0b7c2e9a41d0f3c58e6a1b9d24f7c0e3a',
			},
			{
				url: `https://btcpay.northside.example.org/shop/api/v1/stores/${TENANTS.northside.store}`,
				authorization: 'token northside0b7c2e9a41d0f3c58e6a1b9d24f7c0e3a',
			},
		]);
	} finally {
		testDb.cleanup();
	}
});
