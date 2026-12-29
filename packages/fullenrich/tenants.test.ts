// Two tenants on one instance (X54, X55): each job's callback URL names its
// tenant, each tenant spends its own key, and a delivery is verified with the
// key of the tenant its URL names.
import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { fullenrich } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const KEK = '0123456789abcdef0123456789abcdef';
const WEBHOOK_URL = 'https://app.example.test/webhooks/fullenrich';
const DEFAULT_KEY = 'fe_default_0a1b2c3d4e5f';
const KEYS = {
	acme: 'fe_acme_9f8e7d6c5b4a',
	globex: 'fe_globex_1a2b3c4d5e6f',
} as const;
const CONTACT = {
	first_name: 'Grégoire',
	last_name: 'Démogé',
	domain: 'fullenrich.com',
};
const ENRICHMENT_ID = '2db5ea61-1752-42cf-8ea1-ab1da060cd0a';

afterEach(() => jest.restoreAllMocks());

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'fullenrich', 'acme');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'fullenrich-account-globex',
			created_at: now,
			updated_at: now,
			tenant_id: 'globex',
			integration_id: 'fullenrich-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [fullenrich({ key: DEFAULT_KEY, webhookUrl: WEBHOOK_URL })],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const tenant of ['acme', 'globex'] as const) {
		const keys = corsair.withTenant(tenant).fullenrich.keys;
		await keys.issue_new_dek();
		await keys.set_api_key(KEYS[tenant]);
	}
	return { corsair, testDb };
}

it("starts each tenant's job with its own key and a callback URL naming it", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const seen: { auth: string | null; body: unknown }[] = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (_url, init) => {
			seen.push({
				auth: new Headers(init?.headers).get('authorization'),
				body: JSON.parse(String(init?.body)),
			});
			return Response.json({ enrichment_id: ENRICHMENT_ID });
		});
		for (const tenant of ['acme', 'globex'] as const) {
			await corsair.withTenant(tenant).fullenrich.api.contacts.enrich({
				name: 'Corsair test',
				data: [CONTACT],
			});
		}
		expect(seen).toEqual([
			{
				auth: `Bearer ${KEYS.acme}`,
				body: expect.objectContaining({
					webhook_url: `${WEBHOOK_URL}?tenantId=acme`,
				}),
			},
			{
				auth: `Bearer ${KEYS.globex}`,
				body: expect.objectContaining({
					webhook_url: `${WEBHOOK_URL}?tenantId=globex`,
				}),
			},
		]);
	} finally {
		testDb.cleanup();
	}
});

it('verifies a delivery with the key of the tenant its URL names', async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const body = JSON.stringify({
			id: ENRICHMENT_ID,
			name: 'Corsair test',
			status: 'FINISHED',
			cost: { credits: 1 },
			data: [{ input: CONTACT, custom: {}, contact_info: { work_emails: [] } }],
		});
		const signed = (key: string) => ({
			'content-type': 'application/json',
			'x-signature-sha1': createHmac('sha1', key).update(body).digest('hex'),
		});
		const deliver = (key: string) =>
			processWebhook(corsair, signed(key), body, { tenantId: 'globex' });

		await expect(deliver(KEYS.globex)).resolves.toMatchObject({
			plugin: 'fullenrich',
			action: 'enrichments.finished',
			response: { success: true },
		});
		// Another tenant's key, or the plugin-level key, does not verify it.
		for (const key of [KEYS.acme, DEFAULT_KEY]) {
			const routed = await deliver(key);
			expect(routed.response).toMatchObject({ success: false });
		}
	} finally {
		testDb.cleanup();
	}
});
