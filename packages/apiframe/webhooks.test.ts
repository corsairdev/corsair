import { createHash, createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { apiframe, apiframeWebhookSchemas } from './index';

const jobId = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890';
const completed = {
	event: 'completed',
	jobId,
	status: 'COMPLETED',
	result: { images: ['https://cdn2.apiframe.ai/images/mountain.png'] },
};
const failed = {
	event: 'failed',
	jobId,
	status: 'FAILED',
	error: 'Generation failed',
};
const progress = {
	event: 'progress',
	jobId,
	status: 'PROCESSING',
	progress: 45,
};

function headers(body: string, key: string) {
	const secret = createHash('sha256').update(key).digest('hex');
	return {
		'x-webhook-signature': `sha256=${createHmac('sha256', secret).update(body).digest('hex')}`,
	};
}

it.each([completed, failed, progress])(
	'parses the documented $event delivery and accepts a Hub retry',
	async (payload) => {
		const app = createCorsair({ plugins: [apiframe()] });
		const name = `jobs.${payload.event}` as keyof typeof apiframeWebhookSchemas;
		expect(apiframeWebhookSchemas[name].response.parse(payload)).toEqual(
			payload,
		);
		await expect(
			processWebhook(app, {}, JSON.stringify(payload), undefined, {
				plugin: 'apiframe',
				hubVerified: true,
			}),
		).resolves.toMatchObject({
			response: { success: true },
		});
	},
);

it('routes two tenants by callback IDs and refuses a mismatched signature', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'apiframe', 'west');
		const now = new Date();
		await db
			.insertInto('corsair_accounts')
			.values({
				id: 'apiframe-account-east',
				created_at: now,
				updated_at: now,
				tenant_id: 'east',
				integration_id: 'apiframe-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const seen: string[] = [];
		const app = createCorsair({
			plugins: [
				apiframe({
					webhookHooks: {
						jobs: {
							completed: {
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
		await app.keys.apiframe.issue_new_dek();
		for (const tenant of ['west', 'east']) {
			const keys = app.withTenant(tenant).apiframe.keys;
			await keys.issue_new_dek();
			await keys.set_api_key(`unit-apiframe-${tenant}`);
			await keys.set_webhook_routing_id(`route-${tenant}`);
		}
		const body = JSON.stringify(completed);
		for (const tenant of ['west', 'east']) {
			await expect(
				processWebhook(app, headers(body, `unit-apiframe-${tenant}`), body, {
					routing_id: `route-${tenant}`,
				}),
			).resolves.toMatchObject({ response: { success: true } });
			const foreign = tenant === 'west' ? 'east' : 'west';
			await expect(
				processWebhook(app, headers(body, `unit-apiframe-${foreign}`), body, {
					routing_id: `route-${tenant}`,
				}),
			).resolves.toMatchObject({ response: { statusCode: 401 } });
		}
		expect(seen).toEqual(['west', 'east']);
	} finally {
		cleanup();
	}
});

it('omits output URLs that contain personal email addresses from accepted event payloads', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [apiframe({ webhookHooks: { jobs: { completed: { after } } } })],
	});
	const images = [
		'https://cdn2.apiframe.ai/images/test%40example.com/image.png',
		'https://cdn2.apiframe.ai/images/202-555-0125.png',
	];
	const delivery = await processWebhook(
		app,
		{},
		JSON.stringify({
			...completed,
			result: { images },
		}),
		undefined,
		{ plugin: 'apiframe', hubVerified: true },
	);
	expect(delivery.response).toMatchObject({ success: true });
	expect(after).toHaveBeenCalledWith(
		expect.anything(),
		expect.objectContaining({
			data: expect.objectContaining({ result: { images: [null, images[1]] } }),
		}),
		undefined,
	);
});
