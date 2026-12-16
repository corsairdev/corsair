import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { phrase } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

// Two tenants share one webhook endpoint (as on Hub). Each delivery names its
// Phrase project; the account that stored that project_id gets it and checks
// the signature with its own webhook secret (X30).

const KEK = '0123456789abcdef0123456789abcdef';
type Tenant = { token: string; projectId: string; secret: string };
const TENANTS: Record<'acme' | 'globex', Tenant> = {
	acme: {
		token: 'acme-phrase-access-token-0001',
		projectId: 'b03a7454e684c6f116ca8052fb677016',
		secret: 'acme-phrase-webhook-secret',
	},
	globex: {
		token: 'globex-phrase-access-token-0002',
		projectId: '9a8b7c6d5e4f30211203f4e5d6c7b8a9',
		secret: 'globex-phrase-webhook-secret',
	},
};

function delivery(tenant: Tenant, signWith = tenant.secret) {
	const now = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
	const body = JSON.stringify({
		event: 'keys:create',
		message:
			'Jordan Lee created key checkout.pay_button in project Acme Checkout',
		sent_at: now,
		user: {
			id: '4b900420b2372c07e4ec8a65083c9988',
			username: 'jordan-lee',
			name: 'Jordan Lee',
			gravatar_uid: '0b4c20a2b5573aea807781d34d974a7e',
		},
		project: {
			id: tenant.projectId,
			name: 'Acme Checkout',
			slug: 'acme-checkout',
			main_format: null,
			project_image_url: null,
			created_at: '2026-12-08T18:46:01Z',
			updated_at: now,
			point_of_contact: null,
		},
		branch: null,
		key: {
			id: '3608d6c67b010ac76241333338324f72',
			name: 'checkout.pay_button',
			description: 'Label of the pay button on the checkout page',
			name_hash: '3bf44933a4839a829301bcdba97c320d',
			plural: false,
			use_ordinal_rules: false,
			tags: [],
			data_type: 'string',
			created_at: now,
			updated_at: now,
			max_characters_allowed: 0,
		},
	});
	return {
		body,
		headers: {
			'content-type': 'application/json',
			'user-agent': 'PhraseApp',
			'x-phraseapp-event': 'keys:create',
			'x-phraseapp-signature': createHmac('sha256', signWith)
				.update(body)
				.digest('base64'),
		},
	};
}

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'phrase', 'acme');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'phrase-account-globex',
			created_at: now,
			updated_at: now,
			tenant_id: 'globex',
			integration_id: 'phrase-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [phrase()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, tenant] of Object.entries(TENANTS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.phrase.keys.issue_new_dek();
		await scoped.phrase.keys.set_api_key(tenant.token);
		await scoped.phrase.keys.set_project_id(tenant.projectId);
		await scoped.phrase.keys.set_webhook_signature(tenant.secret);
	}
	return { corsair, testDb };
}

afterEach(() => jest.restoreAllMocks());

it('routes each delivery on one shared endpoint to the tenant that owns its project', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const { corsair, testDb } = await twoTenants();
	try {
		for (const tenant of Object.values(TENANTS)) {
			const { body, headers } = delivery(tenant);
			await expect(
				processWebhook(corsair, headers, body),
			).resolves.toMatchObject({
				plugin: 'phrase',
				action: 'keys.created',
				response: { success: true },
			});
		}
		// Deliveries are checked with the stored secret alone: no call to Phrase.
		expect(fetch).not.toHaveBeenCalled();
	} finally {
		testDb.cleanup();
	}
});

it("refuses a delivery that names one tenant's project but is signed with another's secret", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const forged = delivery(TENANTS.acme, TENANTS.globex.secret);
		await expect(
			processWebhook(corsair, forged.headers, forged.body),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	} finally {
		testDb.cleanup();
	}
});
