import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { surfe } from './index';

const timestamp = 1_800_000_000_000;
const event = {
	eventType: 'person.enrichment.completed',
	data: {
		enrichmentID: 'example-job',
		person: { emails: [{ email: 'ada@example.com' }] },
	},
};

function signed(raw: string, secret: string, time = timestamp) {
	const hash = createHmac('sha256', secret)
		.update(`${time}.${raw}`)
		.digest('hex');
	return { 'X-Surfe-Signature': `t=${time}, v0=${hash}, version=1` };
}

beforeEach(() => jest.spyOn(Date, 'now').mockReturnValue(timestamp));
afterEach(() => jest.restoreAllMocks());

it('verifies the raw delivery with the selected tenant’s stored secret and emits only the job reference', async () => {
	const database = createTestDatabase();
	try {
		await createIntegrationAndAccount(database.db, 'surfe', 'west');
		const date = new Date();
		await database.db
			.insertInto('corsair_accounts')
			.values({
				id: 'surfe-account-east',
				created_at: date,
				updated_at: date,
				tenant_id: 'east',
				integration_id: 'surfe-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const after = jest.fn();
		const corsair = createCorsair({
			database: database.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
			plugins: [
				surfe({
					webhookSecret: 'test-option-key',
					webhookHooks: { events: { personCompleted: { after } } },
				}),
			],
		});
		const raw = JSON.stringify(event, null, 2);
		for (const tenant of ['west', 'east']) {
			const keys = corsair.withTenant(tenant).surfe.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_signing_secret(`test-${tenant}-key`);
			await expect(
				processWebhook(corsair, signed(raw, `test-${tenant}-key`), raw, {
					tenantId: tenant,
				}),
			).resolves.toMatchObject({
				plugin: 'surfe',
				action: 'events.personCompleted',
				response: { success: true },
			});
		}
		for (const secret of ['test-east-key', 'test-option-key']) {
			await expect(
				processWebhook(corsair, signed(raw, secret), raw, { tenantId: 'west' }),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
		}
		expect(after.mock.calls.map(([ctx]) => ctx.tenantId)).toEqual([
			'west',
			'east',
		]);
		expect(after.mock.calls[0]?.[1]?.data).toEqual({
			eventType: event.eventType,
			data: { enrichmentID: 'example-job' },
		});
	} finally {
		database.cleanup();
	}
});

it('rejects expired, altered and unsigned deliveries', async () => {
	const secret = 'test-webhook-key';
	const corsair = createCorsair({
		plugins: [surfe({ webhookSecret: secret })],
	});
	const raw = JSON.stringify(event);
	for (const headers of [
		signed(raw, secret, timestamp - 300_001),
		signed(`${raw} `, secret),
		{},
	]) {
		await expect(processWebhook(corsair, headers, raw)).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	}
});

it.each([
	['person.enrichment.completed', 'personCompleted'],
	['person.batch-enrichment.completed', 'peopleBatchCompleted'],
	['company.enrichment.completed', 'companyCompleted'],
])('dispatches the documented %s event', async (eventType, action) => {
	const secret = 'test-webhook-key';
	const corsair = createCorsair({
		plugins: [surfe({ webhookSecret: secret })],
	});
	const raw = JSON.stringify({ ...event, eventType });
	await expect(
		processWebhook(corsair, signed(raw, secret), raw),
	).resolves.toMatchObject({
		action: `events.${action}`,
		response: { success: true },
	});
});
