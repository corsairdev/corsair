import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mindbody } from './index';
import { MINDBODY_EVENTS } from './webhooks';

// Two businesses share one webhook endpoint (as on Hub). A Mindbody delivery names its business in
// eventData.siteId, so it is routed to the tenant whose stored site_id matches, with no ?tenantId=,
// and checked with the developer account's keys (the webhookSecret option, every tenant) plus that
// tenant's own stored keys (webhook_signature, one per subscription). A subscription belongs to the
// developer account and signs every business's events, and Mindbody deactivates it for all of them
// once its URL stops answering 2xx, so a delivery a tenant can't take gets 202, unprocessed.

const KEK = '0123456789abcdef0123456789abcdef';
type Tenant = { key: string; siteId: string; signingKey: string };
const TENANTS: Record<'harbor' | 'northside', Tenant> = {
	harbor: {
		key: '3c9f0e2a7b4d4f18a6e15c2d9b07f4e1',
		siteId: '-99',
		signingKey: 'Xk3tR9vLp2QwZ8nB5cF1hJ7mD4sG6yA0',
	},
	northside: {
		key: '8e1b4d7a2c5f4e09b3d6a9c2f5e8b1d4',
		siteId: '5734',
		signingKey: 'Qm7Wc2Lr9Tz4Kx1Nb8Vh5Jd3Fs6Gp0Ya',
	},
};

function delivery(siteId: string, signingKey: string) {
	const body = JSON.stringify({
		messageId: 'ASwFMoA2Q5UKw69g3RDbvU',
		eventId: 'client.created',
		eventSchemaVersion: 1,
		eventInstanceOriginationDateTime: '2026-12-08T17:12:00Z',
		eventData: {
			...MINDBODY_EVENTS['client.created'].example,
			siteId: Number(siteId),
		},
	});
	return {
		headers: {
			'content-type': 'application/json',
			'x-mindbody-signature': `sha256=${createHmac('sha256', signingKey).update(body).digest('base64')}`,
		},
		body,
	};
}

/** Counts the deliveries that reached the after hook (processed ones only). */
let processed: string[] = [];
const webhookHooks = {
	client: {
		created: {
			after: async (ctx: { tenantId?: string }) => {
				processed.push(ctx.tenantId ?? 'default');
			},
		},
	},
};

beforeEach(() => {
	processed = [];
});

async function twoTenants(options: { webhookSecret?: string } = {}) {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'mindbody', 'harbor');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'mindbody-account-northside',
			created_at: now,
			updated_at: now,
			tenant_id: 'northside',
			integration_id: 'mindbody-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [mindbody({ ...options, webhookHooks } as never)],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, tenant] of Object.entries(TENANTS)) {
		const keys = corsair.withTenant(tenantId).mindbody.keys;
		await keys.issue_new_dek();
		await keys.set_api_key(tenant.key);
		await keys.set_site_id(tenant.siteId);
		await keys.set_webhook_signature(tenant.signingKey);
	}
	return { corsair, testDb };
}

jest.spyOn(console, 'error').mockImplementation(() => undefined);

it("routes each delivery by eventData.siteId and checks it with that tenant's key", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		for (const tenant of Object.values(TENANTS)) {
			const { headers, body } = delivery(tenant.siteId, tenant.signingKey);
			await expect(
				processWebhook(corsair, headers, body),
			).resolves.toMatchObject({
				plugin: 'mindbody',
				action: 'client.created',
				response: { success: true },
			});
		}
	} finally {
		testDb.cleanup();
	}
});

it('answers 202 without processing a delivery signed with a key only the other tenant stored (X74)', async () => {
	// northside created a subscription; it signs harbor's events too.
	const { corsair, testDb } = await twoTenants();
	try {
		const { headers, body } = delivery(
			TENANTS.harbor.siteId,
			TENANTS.northside.signingKey,
		);
		await expect(processWebhook(corsair, headers, body)).resolves.toMatchObject(
			{
				plugin: 'mindbody',
				action: 'client.created',
				response: { success: false, statusCode: 202 },
			},
		);
		expect(processed).toEqual([]);
	} finally {
		testDb.cleanup();
	}
});

it("verifies every business's deliveries with the developer account's keys in webhookSecret (X74)", async () => {
	const account = 'Lr5Tq8Wz2Nc7Xb4Kv1Hm9Jd6Fs3Gp0Ye';
	const { corsair, testDb } = await twoTenants({ webhookSecret: account });
	try {
		for (const tenant of Object.values(TENANTS)) {
			const { headers, body } = delivery(tenant.siteId, account);
			await expect(
				processWebhook(corsair, headers, body),
			).resolves.toMatchObject({
				plugin: 'mindbody',
				action: 'client.created',
				response: { success: true },
			});
		}
		expect(processed.sort()).toEqual(['harbor', 'northside']);
	} finally {
		testDb.cleanup();
	}
});

it('answers 202 without processing a delivery for a site no tenant has (X74)', async () => {
	for (const webhookSecret of [undefined, TENANTS.harbor.signingKey]) {
		const { corsair, testDb } = await twoTenants({ webhookSecret });
		try {
			const { headers, body } = delivery('8080', TENANTS.harbor.signingKey);
			await expect(
				processWebhook(corsair, headers, body),
			).resolves.toMatchObject({
				plugin: 'mindbody',
				response: {
					success: false,
					statusCode: 202,
					error: expect.stringContaining('no tenant holds site 8080'),
				},
			});
			expect(processed).toEqual([]);
		} finally {
			testDb.cleanup();
		}
	}
});

it('still refuses a delivery without a Mindbody signature (401)', async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const { headers, body } = delivery(
			TENANTS.harbor.siteId,
			TENANTS.harbor.signingKey,
		);
		for (const signature of [undefined, 'sha256=short', 'md5=abc']) {
			const sent: Record<string, string> = {
				'content-type': headers['content-type'],
			};
			if (signature) sent['x-mindbody-signature'] = signature;
			await expect(
				processWebhook(corsair, sent, body, undefined, { plugin: 'mindbody' }),
			).resolves.toMatchObject({
				plugin: 'mindbody',
				response: { success: false, statusCode: 401 },
			});
		}
		expect(processed).toEqual([]);
	} finally {
		testDb.cleanup();
	}
});

it('matches no plugin on the shared route when the signature header is missing (a 404 there)', async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const { headers, body } = delivery(
			TENANTS.harbor.siteId,
			TENANTS.harbor.signingKey,
		);
		await expect(
			processWebhook(
				corsair,
				{ 'content-type': headers['content-type'] },
				body,
			),
		).resolves.toMatchObject({ plugin: null });
		expect(processed).toEqual([]);
	} finally {
		testDb.cleanup();
	}
});

it('checks every signing key a tenant stored (one per subscription, X13)', async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const second = 'Nw4Hb7Tq1Zc8Rm5Kx2Vf9Jp6Ld3Gs0Ye';
		const { headers, body } = delivery(TENANTS.northside.siteId, second);
		await expect(processWebhook(corsair, headers, body)).resolves.toMatchObject(
			{
				response: { success: false, statusCode: 202 },
			},
		);
		await corsair
			.withTenant('northside')
			.mindbody.keys.set_webhook_signature(
				`${TENANTS.northside.signingKey} ${second}`,
			);
		await expect(processWebhook(corsair, headers, body)).resolves.toMatchObject(
			{
				response: { success: true },
			},
		);
		const first = delivery(
			TENANTS.northside.siteId,
			TENANTS.northside.signingKey,
		);
		await expect(
			processWebhook(corsair, first.headers, first.body),
		).resolves.toMatchObject({
			response: { success: true },
		});
	} finally {
		testDb.cleanup();
	}
});
