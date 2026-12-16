import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { zigpoll } from './index';

const example = {
	type: 'submitted-responses',
	accountId: 'acct-west',
	pollId: 'poll-first',
	participantId: 'participant-1',
	metadata: {},
	responses: {},
	submissionsComplete: false,
	timestamp: 1754400000000,
	email: 'respondent@example.com',
	emails: ['respondent@example.com'],
};

function signed(body: string, key: string, now = Date.now()) {
	return {
		'X-Zigpoll-Signature': `t=${now},v1=${createHmac('sha256', key).update(`${now}.${body}`).digest('hex')}`,
		'X-Zigpoll-Delivery-Id': 'not-a-credential-123',
	};
}

it.each(['submitted-responses', 'completed-survey'])(
	'accepts the raw signed %s delivery and protects respondent addresses',
	async (type) => {
		const app = createCorsair({
			plugins: [
				zigpoll({
					signingSecret: 'demo-signing-secret',
					accountId: example.accountId,
				}),
			],
		});
		const body = JSON.stringify({ ...example, type }, null, 2);
		const headers = signed(body, 'demo-signing-secret');
		const action = type === 'submitted-responses' ? 'submitted' : 'completed';
		await expect(processWebhook(app, headers, body)).resolves.toMatchObject({
			action: 'surveys.' + action,
			response: { success: true },
		});
		const accepted = await app.zigpoll.webhooks.surveys[action].handler({
			headers,
			rawBody: body,
			payload: JSON.parse(body),
		});
		expect(accepted).toMatchObject({
			success: true,
			data: { type, deliveryId: 'not-a-credential-123' },
		});
		expect(JSON.stringify(accepted)).not.toContain(example.email);
		await expect(
			processWebhook(app, headers, JSON.stringify({ ...example, type })),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		await expect(
			processWebhook(
				app,
				signed(body, 'demo-signing-secret', Date.now() - 301_000),
				body,
			),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
	},
);

it('selects each tenant by its public account ID, then verifies with that tenant’s signing secret', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'zigpoll', 'west');
		const now = new Date();
		await db
			.insertInto('corsair_accounts')
			.values({
				id: 'zigpoll-account-east',
				created_at: now,
				updated_at: now,
				tenant_id: 'east',
				integration_id: 'zigpoll-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const seen: string[] = [];
		const app = createCorsair({
			plugins: [
				zigpoll({
					webhookHooks: {
						surveys: {
							submitted: {
								after: async (ctx) => {
									seen.push(ctx.tenantId ?? 'default');
								},
							},
						},
					},
				}),
			],
			database: db,
			kek: Buffer.alloc(32, 8).toString('base64'),
			multiTenancy: true,
		});
		await app.keys.zigpoll.issue_new_dek();
		for (const tenant of ['west', 'east']) {
			const keys = app.withTenant(tenant).zigpoll.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_account_id(`acct-${tenant}`);
			await keys.set_webhook_signing_secret(`unit-signing-${tenant}`);
		}
		for (const tenant of ['west', 'east']) {
			const body = JSON.stringify({ ...example, accountId: `acct-${tenant}` });
			await expect(
				processWebhook(app, signed(body, `unit-signing-${tenant}`), body),
			).resolves.toMatchObject({ response: { success: true } });
			await expect(
				processWebhook(app, signed(body, 'foreign-signing-secret'), body),
			).resolves.toMatchObject({ response: { statusCode: 401 } });
		}
		expect(seen).toEqual(['west', 'east']);
	} finally {
		cleanup();
	}
});
