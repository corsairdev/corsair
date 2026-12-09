import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { dailybot } from './index';

// Two tenants share one callback endpoint (as on Hub). Each Dailybot organization signs
// with its own secret; a callback reaches the tenant whose stored organization_id is the
// organization in the body, or the tenant the callback_url names in ?tenantId= (X30, X55).

const KEK = '0123456789abcdef0123456789abcdef';
type Tenant = { key: string; organizationId: string; secret: string };
const TENANTS: Record<'acme' | 'globex', Tenant> = {
	acme: {
		key: 'dbk_acme_6f2a9c1e7b3d4a8f',
		organizationId: 'ba2371a9-81c7-4132-b9c4-a338561ec3a0',
		secret: 'YWNtZS1jYWxsYmFjay1zaWduaW5nLXNlY3JldA',
	},
	globex: {
		key: 'dbk_globex_0e5c2b9d4a1f',
		organizationId: '5d7e9f1a-2b3c-4d5e-8f6a-7b8c9d0e1f2a',
		secret: 'Z2xvYmV4LWNhbGxiYWNrLXNpZ25pbmctc2VjcmV0',
	},
};

function click(organizationId: string, secret: string) {
	const body = JSON.stringify({
		event: 'button_click',
		bot_message_id: '$db/ae007b43-dde2-4fa9-bce3-71fb0975a249',
		button: { id: '$btn/7c1f0e2a', value: 'approve' },
		user: {
			id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
			display_name: 'Juan Perez',
		},
		organization: { id: organizationId, name: 'Some Org' },
		platform: 'slack',
		channel: { id: 'D0123456', type: 'im' },
		modal_fields: null,
		metadata: {},
		sent_at: '2026-12-08T14:30:00Z',
		clicked_at: '2026-12-08T14:31:12Z',
	});
	const t = String(Math.floor(Date.now() / 1000));
	const v1 = createHmac('sha256', Buffer.from(secret, 'base64url'))
		.update(`${t}.${body}`)
		.digest('hex');
	return {
		body,
		headers: {
			'content-type': 'application/json',
			'x-dailybot-event': 'button_click',
			'x-dailybot-timestamp': t,
			'x-dailybot-signature': `t=${t}, v1=${v1}`,
		},
	};
}

async function twoTenants(storeOrganization: boolean) {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'dailybot', 'acme');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'dailybot-account-globex',
			created_at: now,
			updated_at: now,
			tenant_id: 'globex',
			integration_id: 'dailybot-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [dailybot()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, tenant] of Object.entries(TENANTS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.dailybot.keys.issue_new_dek();
		await scoped.dailybot.keys.set_api_key(tenant.key);
		await scoped.dailybot.keys.set_webhook_signature(tenant.secret);
		if (storeOrganization) {
			await scoped.dailybot.keys.set_organization_id(tenant.organizationId);
		}
	}
	return { corsair, testDb };
}

it('routes each callback on one shared endpoint to the tenant that stored its organization', async () => {
	const { corsair, testDb } = await twoTenants(true);
	try {
		for (const tenant of Object.values(TENANTS)) {
			const { body, headers } = click(tenant.organizationId, tenant.secret);
			await expect(
				processWebhook(corsair, headers, body),
			).resolves.toMatchObject({
				plugin: 'dailybot',
				action: 'buttons.clicked',
				response: { success: true },
			});
		}
	} finally {
		testDb.cleanup();
	}
});

it("refuses a callback naming one tenant's organization but signed with the other's secret", async () => {
	const { corsair, testDb } = await twoTenants(true);
	try {
		const { body, headers } = click(
			TENANTS.globex.organizationId,
			TENANTS.acme.secret,
		);
		await expect(processWebhook(corsair, headers, body)).resolves.toMatchObject(
			{
				plugin: 'dailybot',
				response: { success: false, statusCode: 401 },
			},
		);
	} finally {
		testDb.cleanup();
	}
});

it('routes by ?tenantId= in the callback_url when no organization is stored', async () => {
	const { corsair, testDb } = await twoTenants(false);
	try {
		for (const [tenantId, tenant] of Object.entries(TENANTS)) {
			const { body, headers } = click(tenant.organizationId, tenant.secret);
			await expect(
				processWebhook(corsair, headers, body, { tenantId }),
			).resolves.toMatchObject({
				plugin: 'dailybot',
				action: 'buttons.clicked',
				response: { success: true },
			});
		}
		// The globex callback sent to acme's URL is checked with acme's secret.
		const { body, headers } = click(
			TENANTS.globex.organizationId,
			TENANTS.globex.secret,
		);
		await expect(
			processWebhook(corsair, headers, body, { tenantId: 'acme' }),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		// Without either route it runs as the default tenant, which has no secret.
		await expect(processWebhook(corsair, headers, body)).resolves.toMatchObject(
			{
				response: { success: false, statusCode: 401 },
			},
		);
	} finally {
		testDb.cleanup();
	}
});
