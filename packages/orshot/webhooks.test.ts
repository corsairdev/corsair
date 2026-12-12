import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { orshot, orshotWebhookSchemas } from './index';

const event = {
	id: 'evt_4b1f0c9e2a7d4c51a3e8f6d2b9c07a11',
	type: 'social.comment.received',
	created_at: '2026-12-09T10:15:02.000Z',
	workspace_id: 107,
	data: {
		item: {
			id: 5812,
			kind: 'comment',
			platform: 'instagram',
			accountId: 15,
			text: 'Do you ship to Canada?',
			state: 'open',
		},
	},
};
const render = {
	event: 'render_job.finished',
	job: {
		id: 1204,
		status: 'succeeded',
		finished: true,
		result: { data: { content: 'https://storage.orshot.com/render.mp4' } },
		metadata: 'order-8412',
	},
};
function signature(
	raw: string,
	secret: string,
	time = String(Math.floor(Date.now() / 1000)),
) {
	return {
		'x-orshot-signature': `t=${time},v1=${createHmac('sha256', secret).update(`${time}.${raw}`).digest('hex')}`,
	};
}

it('handles documented workspace and render events on Hub retry without signature headers', async () => {
	const app = createCorsair({ plugins: [orshot()] });
	expect(
		orshotWebhookSchemas['events.socialCommentReceived'].response.parse(event),
	).toEqual(event);
	expect(
		orshotWebhookSchemas['renders.finished'].response.parse(render),
	).toEqual(render);
	const options = { plugin: 'orshot', hubVerified: true } as const;
	await expect(
		processWebhook(app, {}, JSON.stringify(event), undefined, options),
	).resolves.toMatchObject({ response: { success: true } });
	await expect(
		processWebhook(app, {}, JSON.stringify(render), undefined, options),
	).resolves.toMatchObject({ response: { success: true } });
});

it('routes by stored workspace id and rejects another workspace signature, stale signatures, and tampered bodies', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'orshot', 'west');
		const now = new Date();
		await db
			.insertInto('corsair_accounts')
			.values({
				id: 'orshot-account-east',
				created_at: now,
				updated_at: now,
				tenant_id: 'east',
				integration_id: 'orshot-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const seen: string[] = [];
		const app = createCorsair({
			plugins: [
				orshot({
					webhookHooks: {
						events: {
							socialCommentReceived: {
								after: async (ctx) => {
									seen.push(ctx.tenantId ?? 'default');
								},
							},
						},
					},
				}),
			],
			database: db,
			kek: Buffer.alloc(32, 9).toString('base64'),
			multiTenancy: true,
		});
		await app.keys.orshot.issue_new_dek();
		const tenants = [
			['west', 107, 'unit-hook-west'],
			['east', 208, 'unit-hook-east'],
		] as const;
		for (const [tenant, workspace, secret] of tenants) {
			const keys = app.withTenant(tenant).orshot.keys;
			await keys.issue_new_dek();
			await keys.set_workspace_id(String(workspace));
			await keys.set_webhook_secrets(
				JSON.stringify([secret, 'unit-secondary-orshot-secret']),
			);
			await keys.set_render_webhook_secret(`${secret}-render`);
		}
		for (const [tenant, workspace, secret] of tenants) {
			const raw = JSON.stringify({ ...event, workspace_id: workspace });
			await expect(
				processWebhook(app, signature(raw, secret), raw),
			).resolves.toMatchObject({ response: { success: true } });
			const foreign = tenant === 'west' ? tenants[1][2] : tenants[0][2];
			await expect(
				processWebhook(app, signature(raw, foreign), raw),
			).resolves.toMatchObject({ response: { statusCode: 401 } });
			const stale = String(Math.floor(Date.now() / 1000) - 301);
			await expect(
				processWebhook(app, signature(raw, secret, stale), raw),
			).resolves.toMatchObject({ response: { statusCode: 401 } });
			await expect(
				processWebhook(
					app,
					signature(raw, secret),
					raw.replace('Canada', 'France'),
				),
			).resolves.toMatchObject({ response: { statusCode: 401 } });
		}
		expect(seen).toEqual(['west', 'east']);
		const raw = JSON.stringify(render);
		await expect(
			processWebhook(app, signature(raw, 'unit-hook-west-render'), raw, {
				workspace_id: '107',
			}),
		).resolves.toMatchObject({ response: { success: true } });
		await expect(
			processWebhook(app, signature(raw, 'unit-hook-west-render'), raw, {
				workspace_id: '208',
			}),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
	} finally {
		cleanup();
	}
});

it('preserves event and actor identifiers while hiding personal display fields', async () => {
	const app = createCorsair({ plugins: [orshot()] });
	const payload = {
		...event,
		data: {
			item: {
				...event.data.item,
				author: {
					id: 'actor-5812',
					name: 'Test Example',
					username: 'test-example',
					avatar: 'https://example.com/avatar.png',
				},
			},
		},
	};
	const result = await app.orshot.webhooks.events.socialCommentReceived.handler(
		{ payload, headers: {}, hubVerified: true },
	);
	expect(result).toMatchObject({
		success: true,
		data: { id: event.id, data: { item: { author: { id: 'actor-5812' } } } },
	});
	expect(JSON.stringify(result)).not.toMatch(
		/Test Example|test-example|avatar\.png/,
	);
});

it.each([
	['batch+1234567', 'batch+1234567'],
	['order-8412', 'order-8412'],
	['+12025550125', '[REDACTED]'],
	['12025550125', '[REDACTED]'],
])(
	'protects personal render metadata and carries correlation tokens',
	async (metadata, expected) => {
		const app = createCorsair({ plugins: [orshot()] });
		const payload = { ...render, job: { ...render.job, metadata } };
		const result = await app.orshot.webhooks.renders.finished.handler({
			payload,
			headers: {},
			hubVerified: true,
		});
		expect(result).toMatchObject({
			success: true,
			data: { job: { metadata: expected } },
		});
	},
);
