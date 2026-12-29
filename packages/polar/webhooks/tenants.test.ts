import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { polar } from '../index';
import examples from './examples.json';

// Two tenants share one webhook URL (no ?tenantId=). Each delivery names its organization, and
// the tenant whose stored organization_id matches checks it with its own secret.

const KEK = '0123456789abcdef0123456789abcdef';
const ORG = '3f1c2a8e-5b7d-4e9a-a1c6-0d2e4f6a8b10';
const TENANTS = {
	harbor: {
		organization: ORG,
		secret: 'whsec_aGFyYm9yLXNpZ25pbmcta2V5LTIwMjYtMTI=',
		environment: 'sandbox',
	},
	northside: {
		organization: '8e2d4f6a-1b3c-4d5e-9f7a-2c4e6a8b0d12',
		secret: 'whsec_bm9ydGhzaWRlLXNpZ25pbmcta2V5LTIwMjY=',
		environment: undefined,
	},
};
const bodies = examples as Record<string, { data: Record<string, unknown> }>;

function delivery(organization: string, secret: string) {
	const body = JSON.stringify({
		...bodies['order.paid'],
		data: {
			...bodies['order.paid']?.data,
			customer: {
				...(bodies['order.paid']?.data.customer as object),
				organization_id: organization,
			},
		},
	});
	const timestamp = String(Math.floor(Date.now() / 1000));
	const signature = createHmac('sha256', Buffer.from(secret.slice(6), 'base64'))
		.update(`msg_1.${timestamp}.${body}`)
		.digest('base64');
	return {
		headers: {
			'content-type': 'application/json',
			'webhook-id': 'msg_1',
			'webhook-timestamp': timestamp,
			'webhook-signature': `v1,${signature}`,
		},
		body,
	};
}

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'polar', 'harbor');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'polar-account-northside',
			created_at: now,
			updated_at: now,
			tenant_id: 'northside',
			integration_id: 'polar-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [polar()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, tenant] of Object.entries(TENANTS)) {
		const keys = corsair.withTenant(tenantId).polar.keys;
		await keys.issue_new_dek();
		await keys.set_api_key(`polar_oat_${tenantId}_4f1a`);
		await keys.set_organization_id(tenant.organization);
		await keys.set_webhook_signature(tenant.secret);
		if (tenant.environment) await keys.set_environment(tenant.environment);
	}
	return { corsair, testDb };
}

afterEach(() => jest.restoreAllMocks());

it("routes each delivery to the tenant of the organization it names, checked with that tenant's secret", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		for (const tenant of Object.values(TENANTS)) {
			const { headers, body } = delivery(tenant.organization, tenant.secret);
			await expect(
				processWebhook(corsair, headers, body),
			).resolves.toMatchObject({
				plugin: 'polar',
				action: 'order.paid',
				response: { success: true },
			});
		}
	} finally {
		testDb.cleanup();
	}
});

it("refuses a delivery that names one tenant's organization but is signed with the other's secret", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const { headers, body } = delivery(
			TENANTS.harbor.organization,
			TENANTS.northside.secret,
		);
		await expect(processWebhook(corsair, headers, body)).resolves.toMatchObject(
			{
				plugin: 'polar',
				response: { success: false, statusCode: 401 },
			},
		);
	} finally {
		testDb.cleanup();
	}
});

it("sends each tenant's calls to its own environment and token", async () => {
	const { corsair, testDb } = await twoTenants();
	const sent: { url: string; authorization: string | null }[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		sent.push({
			url: String(input),
			authorization: new Headers(init?.headers).get('authorization'),
		});
		return new Response(JSON.stringify({ id: ORG, name: 'Example Inc' }), {
			status: 200,
			headers: { 'content-type': 'application/json' },
		});
	});
	try {
		await corsair.withTenant('harbor').polar.api.organizations.get({ id: ORG });
		await corsair
			.withTenant('northside')
			.polar.api.organizations.get({ id: ORG });
		expect(sent).toEqual([
			{
				url: `https://sandbox-api.polar.sh/v1/organizations/${ORG}`,
				authorization: 'Bearer polar_oat_harbor_4f1a',
			},
			{
				url: `https://api.polar.sh/v1/organizations/${ORG}`,
				authorization: 'Bearer polar_oat_northside_4f1a',
			},
		]);
	} finally {
		testDb.cleanup();
	}
});
