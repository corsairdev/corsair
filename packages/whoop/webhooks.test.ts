// WHOOP webhooks (developer.whoop.com/docs/developing/webhooks): the v2 example
// body, signed as the docs say (base64 HMAC-SHA256 of timestamp + body with the
// app's client secret), the Hub retry without headers, and two tenants routed
// by their stored WHOOP user id through the real key lookup (Y53).
import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { whoop } from './index';
import { verifyWhoopSignature } from './webhooks';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const CLIENT_SECRET = 'mock-whoop-client-secret';

function body(userId = 456, type = 'sleep.updated') {
	return JSON.stringify({
		user_id: userId,
		id: '550e8400-e29b-41d4-a716-446655440000',
		type,
		trace_id: 'e369c784-5100-49e8-8098-75d35c47b31b',
	});
}

function signed(
	raw: string,
	secret = CLIENT_SECRET,
	timestamp = String(Date.now()),
) {
	return {
		'content-type': 'application/json',
		'x-whoop-signature': createHmac('sha256', secret)
			.update(timestamp + raw)
			.digest('base64'),
		'x-whoop-signature-timestamp': timestamp,
	};
}

describe('signature', () => {
	it('checks the HMAC of timestamp + body and the timestamp age', () => {
		const raw = body();
		expect(
			verifyWhoopSignature(
				{ headers: signed(raw), rawBody: raw },
				CLIENT_SECRET,
			),
		).toBe(true);
		expect(
			verifyWhoopSignature(
				{ headers: signed(raw), rawBody: `${raw} ` },
				CLIENT_SECRET,
			),
		).toBe(false);
		expect(
			verifyWhoopSignature(
				{ headers: signed(raw, 'another-app'), rawBody: raw },
				CLIENT_SECRET,
			),
		).toBe(false);
		const old = String(Date.now() - 3 * 60 * 60 * 1000);
		expect(
			verifyWhoopSignature(
				{ headers: signed(raw, CLIENT_SECRET, old), rawBody: raw },
				CLIENT_SECRET,
			),
		).toBe(false);
		// A retry within WHOOP's hour of retries still passes.
		const retry = String(Date.now() - 50 * 60 * 1000);
		expect(
			verifyWhoopSignature(
				{ headers: signed(raw, CLIENT_SECRET, retry), rawBody: raw },
				CLIENT_SECRET,
			),
		).toBe(true);
	});
});

describe('processWebhook', () => {
	const corsair = () =>
		createCorsair({
			plugins: [whoop({ webhookSecret: CLIENT_SECRET, whoopUserId: 456 })],
		});

	it.each([
		['sleep.updated', 'sleep.updated'],
		['sleep.deleted', 'sleep.deleted'],
		['workout.updated', 'workout.updated'],
		['workout.deleted', 'workout.deleted'],
		['recovery.updated', 'recovery.updated'],
		['recovery.deleted', 'recovery.deleted'],
	])('accepts a signed %s', async (type, action) => {
		const raw = body(456, type);
		await expect(
			processWebhook(corsair(), signed(raw), raw),
		).resolves.toMatchObject({
			plugin: 'whoop',
			action,
			response: { success: true },
		});
	});

	it('refuses an unsigned or wrongly signed delivery', async () => {
		const raw = body();
		await expect(
			processWebhook(corsair(), { 'content-type': 'application/json' }, raw),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		await expect(
			processWebhook(corsair(), signed(raw, 'another-app'), raw),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	});

	it('answers an event type WHOOP adds later with 2xx, as unhandled (Y93)', async () => {
		const raw = body(456, 'body_measurement.updated');
		await expect(
			processWebhook(corsair(), signed(raw), raw),
		).resolves.toMatchObject({
			plugin: 'whoop',
			action: 'other.received',
			response: { success: true },
		});
	});

	it("refuses another member's event for the default tenant, with 2xx so WHOOP doesn't retry (Y104)", async () => {
		const raw = body(999);
		await expect(
			processWebhook(corsair(), signed(raw), raw),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 200 },
		});
	});

	it('routes a Hub retry that carries no signature headers (X49, rule 21)', async () => {
		const raw = body();
		const HUB_UNSTORED_HEADER =
			/authorization|cookie|signature|secret|token|key/i;
		const kept = Object.fromEntries(
			Object.entries(signed(raw)).filter(
				([name]) => !HUB_UNSTORED_HEADER.test(name),
			),
		);
		expect(Object.keys(kept)).toEqual(['content-type']);
		await expect(
			processWebhook(
				createCorsair({ plugins: [whoop({ whoopUserId: 456 })] }),
				kept,
				raw,
				undefined,
				{
					plugin: 'whoop',
					hubVerified: true,
				},
			),
		).resolves.toMatchObject({
			plugin: 'whoop',
			action: 'sleep.updated',
			response: { success: true },
		});
	});
});

describe('tenants', () => {
	const KEK = '0123456789abcdef0123456789abcdef';
	const USERS = { harbor: 10129, northside: 9012 } as const;
	let seen: string[] = [];
	const webhookHooks = {
		sleep: {
			updated: {
				after: async (ctx: { tenantId?: string }) => {
					seen.push(ctx.tenantId ?? 'default');
				},
			},
		},
	};

	async function twoTenants() {
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'whoop', 'harbor');
		const now = new Date();
		await testDb.db
			.insertInto('corsair_accounts')
			.values({
				id: 'whoop-account-northside',
				created_at: now,
				updated_at: now,
				tenant_id: 'northside',
				integration_id: 'whoop-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [
				whoop({ webhookSecret: 'default-tenant-only', webhookHooks } as never),
			],
			database: testDb.db,
			kek: KEK,
			multiTenancy: true,
		});
		await corsair.keys.whoop.issue_new_dek();
		await corsair.keys.whoop.set_client_secret(CLIENT_SECRET);
		for (const [tenantId, user] of Object.entries(USERS)) {
			const keys = corsair.withTenant(tenantId).whoop.keys;
			await keys.issue_new_dek();
			await keys.set_whoop_user_id(String(user));
		}
		return { corsair, testDb };
	}

	beforeEach(() => {
		seen = [];
	});

	it("routes each member's event to the tenant that stored their user_id, checked with the app secret", async () => {
		const { corsair, testDb } = await twoTenants();
		try {
			for (const [tenantId, user] of Object.entries(USERS)) {
				const raw = body(user);
				await expect(
					processWebhook(corsair, signed(raw), raw),
				).resolves.toMatchObject({
					plugin: 'whoop',
					response: { success: true },
				});
				expect(seen.at(-1)).toBe(tenantId);
			}
		} finally {
			testDb.cleanup();
		}
	});

	it("runs no hook for a member no tenant linked, even when the default tenant's secret checks out (Y104)", async () => {
		const { corsair, testDb } = await twoTenants();
		try {
			const raw = body(77777);
			// It falls to the default tenant, whose secret signs it: still not handed on.
			await expect(
				processWebhook(corsair, signed(raw, 'default-tenant-only'), raw),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 200 },
			});
			expect(seen).toEqual([]);
		} finally {
			testDb.cleanup();
		}
	});

	it("refuses a named tenant's event signed with the default tenant's option secret", async () => {
		const { corsair, testDb } = await twoTenants();
		try {
			const raw = body(USERS.northside);
			await expect(
				processWebhook(corsair, signed(raw, 'default-tenant-only'), raw),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
			expect(seen).toEqual([]);
		} finally {
			testDb.cleanup();
		}
	});
});
