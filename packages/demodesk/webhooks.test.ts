import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { demodesk, demodeskWebhookSchemas } from './index';
import fixtures from './wire-fixtures.json';

const payload = fixtures.webhooks.find(
	({ name }) => name === 'meetingStarted',
)!.payload;
it.each(fixtures.webhooks)(
	'accepts Hub replay for $name without the custom header',
	async ({ payload, name }) => {
		const after = jest.fn();
		const app = createCorsair({
			plugins: [
				demodesk({
					webhookHooks: {
						events: {
							recordingUploaded: { after },
							recordingTranscriptionPostprocessed: { after },
						},
					},
				}),
			],
		});
		const key = `events.${name}` as keyof typeof demodeskWebhookSchemas;
		expect(
			demodeskWebhookSchemas[key].response.safeParse(payload).success,
		).toBe(true);
		const result = await processWebhook(
			app,
			{},
			JSON.stringify(payload),
			undefined,
			{
				plugin: 'demodesk',
				hubVerified: true,
			},
		);
		expect(result.response?.success).toBe(true);
		if (payload.data.type === 'recordings')
			expect(after).toHaveBeenCalledWith(
				expect.anything(),
				expect.objectContaining({
					data: expect.objectContaining({
						data: expect.objectContaining({
							attributes: { token: payload.data.attributes.token },
						}),
					}),
				}),
				undefined,
			);
	},
);

it('routes callbacks through the stored tenant settings and rejects the other tenant token', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'demodesk', 'west');
		const now = new Date();
		await db
			.insertInto('corsair_accounts')
			.values({
				id: 'demodesk-account-east',
				integration_id: 'demodesk-integration',
				tenant_id: 'east',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const after = jest.fn();
		const app = createCorsair({
			plugins: [
				demodesk({
					webhookToken: 'only-default',
					routingId: 'only-default',
					webhookHooks: { events: { meetingStarted: { after } } },
				}),
			],
			database: db,
			kek: Buffer.alloc(32, 8).toString('base64'),
			multiTenancy: true,
		});
		await app.keys.demodesk.issue_new_dek();
		for (const tenant of ['west', 'east']) {
			const keys = app.withTenant(tenant).demodesk.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_routing_id(`route-${tenant}`);
			await keys.set_webhook_token(`token-${tenant}`);
		}
		for (const [tenant, other] of [
			['west', 'east'],
			['east', 'west'],
		]) {
			const query = { routing_id: `route-${tenant}` };
			const send = (secret: string) =>
				processWebhook(
					app,
					{ 'x-demodesk-webhook-token': secret },
					JSON.stringify(payload),
					query,
				);
			await expect(send(`token-${tenant}`)).resolves.toMatchObject({
				response: { success: true },
			});
			await expect(send(`token-${other}`)).resolves.toMatchObject({
				response: { statusCode: 401 },
			});
			await expect(send('only-default')).resolves.toMatchObject({
				response: { statusCode: 401 },
			});
			expect(after).toHaveBeenLastCalledWith(
				expect.objectContaining({ tenantId: tenant }),
				expect.objectContaining({
					data: { ...payload, data: { ...payload.data, attributes: {} } },
				}),
				undefined,
			);
		}
		expect(after).toHaveBeenCalledTimes(2);
	} finally {
		cleanup();
	}
});

it('exposes only identifiers and timing in webhook hooks', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			demodesk({ webhookHooks: { events: { meetingStarted: { after } } } }),
		],
	});
	await processWebhook(
		app,
		{},
		JSON.stringify({
			...payload,
			data: {
				...payload.data,
				attributes: {
					...payload.data.attributes,
					participantFirstName: 'Alice',
					participantLastName: 'Example',
					participantCompany: 'Example Company',
					participantName: 'Alice Example',
					notes: 'Customer notes',
					description: 'Customer discussion',
					hubspotCompanyName: 'Customer account',
					latestAiSummaryPlaintext: 'Customer summary',
					customFields: { buyer: 'Customer details' },
					startDate: '2026-03-04T00:00:00Z',
					duration: 30,
				},
			},
		}),
		undefined,
		{ plugin: 'demodesk', hubVerified: true },
	);
	expect(after).toHaveBeenCalledTimes(1);
	expect(after.mock.calls[0]?.[1]?.data.data.attributes).toEqual({
		startDate: '2026-03-04T00:00:00Z',
		duration: 30,
	});
});
