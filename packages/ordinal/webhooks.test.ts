import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { ordinal, ordinalWebhookSchemas } from './index';
import events from './webhooks/event-fixtures.json';
import { verifyOrdinal } from './webhooks/verify';

const secret = (byte: number) =>
	`whsec_${Buffer.alloc(24, byte).toString('base64')}`;
const messageId = 'msg_2KWPBgLlAfxdpx2AI54pPJ85f4W';
const published = events.find((event) => event.type === 'post.published');
if (!published) throw new Error('Missing Ordinal post.published fixture.');

function delivery(
	raw: string,
	signingSecret: string,
	timestamp = String(Math.floor(Date.now() / 1000)),
) {
	const digest = createHmac(
		'sha256',
		Buffer.from(signingSecret.slice(6), 'base64'),
	)
		.update(`${messageId}.${timestamp}.${raw}`)
		.digest('base64');
	return {
		'webhook-id': messageId,
		'webhook-timestamp': timestamp,
		'webhook-signature': `v1,${digest}`,
	};
}

it('accepts the published Standard Webhooks v1 signature vector', () => {
	expect(
		verifyOrdinal(
			{
				rawBody: '{"test": 2432232314}',
				payload: { test: 2432232314 },
				headers: {
					'webhook-id': 'msg_p5jXN8AQM9LWM0D4loKWxJek',
					'webhook-timestamp': '1614265330',
					'webhook-signature':
						'v1,g0hM9SsE+OTPJTGt/tmIKtSyZlE3uFJELVlNIOLJ1OE=',
				},
			},
			['whsec_MfKQ9r8GKYqrTwjUPD8ILPZIo2LaLaSw'],
			1614265330000,
		),
	).toBe(true);
});

it.each(events)(
	'validates the vendor payload and matches a Hub retry for $type',
	async (event) => {
		const app = createCorsair({ plugins: [ordinal()] });
		const schemas = Object.values(ordinalWebhookSchemas).filter(
			({ response }) => response.safeParse(event).success,
		);
		expect(schemas).toHaveLength(1);
		await expect(
			processWebhook(
				app,
				{ 'webhook-id': messageId },
				JSON.stringify(event),
				undefined,
				{
					plugin: 'ordinal',
					hubVerified: true,
				},
			),
		).resolves.toMatchObject({
			plugin: 'ordinal',
			response: { success: true },
		});
	},
);

it('routes a signed delivery using stored secrets for each tenant and rejects a forged or stale request', async () => {
	const database = createTestDatabase();
	try {
		await createIntegrationAndAccount(database.db, 'ordinal', 'acme');
		const now = new Date();
		await database.db
			.insertInto('corsair_accounts')
			.values({
				id: 'ordinal-account-north',
				created_at: now,
				updated_at: now,
				tenant_id: 'north',
				integration_id: 'ordinal-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const seen: string[] = [];
		const app = createCorsair({
			plugins: [
				ordinal({
					webhookHooks: {
						post: {
							published: {
								after: async (ctx) => {
									seen.push(ctx.tenantId ?? 'default');
								},
							},
						},
					},
				}),
			],
			database: database.db,
			kek: Buffer.alloc(32, 8).toString('base64'),
			multiTenancy: true,
		});
		await app.keys.ordinal.issue_new_dek();
		const workspaces = [
			['acme', '550e8400-e29b-41d4-a716-446655440000', secret(41)],
			['north', '550e8400-e29b-41d4-a716-446655440009', secret(42)],
		] as const;
		for (const [tenant, id, signingSecret] of workspaces) {
			const keys = app.withTenant(tenant).ordinal.keys;
			await keys.issue_new_dek();
			await keys.set_workspace_id(id);
			await keys.set_webhook_secrets(
				JSON.stringify({
					'550e8400-e29b-41d4-a716-446655440010': signingSecret,
				}),
			);
			const event = structuredClone(published);
			const post = event.data.post;
			if (!post?.workspace)
				throw new Error('Missing Ordinal workspace fixture.');
			post.workspace.id = id;
			const raw = JSON.stringify(event);
			await expect(
				processWebhook(app, delivery(raw, signingSecret), raw),
			).resolves.toMatchObject({ response: { success: true } });
			await expect(
				processWebhook(app, delivery(raw, secret(17)), raw),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
			await expect(
				processWebhook(
					app,
					delivery(
						raw,
						signingSecret,
						String(Math.floor(Date.now() / 1000) - 301),
					),
					raw,
				),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
		}
		expect(seen).toEqual(['acme', 'north']);
	} finally {
		database.cleanup();
	}
});

it('omits actor names and emails from the authenticated approval hook', async () => {
	const event = events.find(
		(item) => item.type === 'campaign.approval.approved',
	);
	expect(event).toBeDefined();
	const observed: unknown[] = [];
	const app = createCorsair({
		plugins: [
			ordinal({
				webhookHooks: {
					campaign: {
						approvalApproved: {
							after: async (_ctx, response) => {
								observed.push(response.data);
							},
						},
					},
				},
			}),
		],
	});
	await expect(
		processWebhook(
			app,
			{ 'webhook-id': messageId },
			JSON.stringify(event),
			undefined,
			{
				plugin: 'ordinal',
				hubVerified: true,
			},
		),
	).resolves.toMatchObject({ response: { success: true } });
	expect(observed[0]).toHaveProperty('data.approval.approvedBy.id');
	expect(observed[0]).not.toHaveProperty('data.approval.approvedBy.firstName');
	expect(observed[0]).not.toHaveProperty('data.approval.approvedBy.lastName');
	expect(observed[0]).not.toHaveProperty('data.approval.approvedBy.email');
});

it('omits a monitoring comment author name while retaining the record reference', async () => {
	const { maskOrdinalOutput } = await import('./privacy');
	const cleaned = maskOrdinalOutput(
		{
			comment: {
				author: { name: 'Sample Person', urn: 'urn:li:person:example' },
			},
			workspace: { name: 'Sample workspace' },
		},
		[],
		true,
	);
	expect(cleaned).toEqual({
		comment: { author: { urn: 'urn:li:person:example' } },
		workspace: { name: 'Sample workspace' },
	});
});
