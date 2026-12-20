import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import type { CorsairWebhook } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { ExtApiV2DataType, WebhookOperation } from './endpoints/models';
import type { OuraContext } from './index';
import { oura } from './index';
import type { OuraWebhookPayload } from './webhooks/types';
import { names } from './webhooks/types';

const plugin = oura({ webhookVerificationToken: 'verification-value' });
const contract = plugin.webhookContract!;
const secret = 'fixture-secret';
function signed(data_type = 'daily_sleep', event_type = 'update') {
	const rawBody = JSON.stringify({
		data_type,
		event_type,
		object_id: 'abc',
		user_id: 'user',
		event_time: '2026-01-01T00:00:00Z',
	});
	const timestamp = '1770000000';
	const signature = createHmac('sha256', secret)
		.update(timestamp + rawBody)
		.digest('hex')
		.toUpperCase();
	return {
		headers: { 'x-oura-timestamp': timestamp, 'x-oura-signature': signature },
		rawBody,
		query: {},
		url: 'https://example.com/oura',
	};
}
it('accepts a signed event and rejects changes to the raw body, timestamp, or secret', () => {
	const req = signed();
	expect(contract.eventName(req)).toBe('summary.dailySleep');
	expect(contract.verify(req, secret)).toBe(true);
	expect(contract.verify({ ...req, rawBody: req.rawBody + ' ' }, secret)).toBe(
		false,
	);
	expect(
		contract.verify(
			{ ...req, headers: { ...req.headers, 'x-oura-timestamp': '1770000001' } },
			secret,
		),
	).toBe(false);
	expect(contract.verify(req, 'different')).toBe(false);
	expect(contract.verify({ ...req, headers: {} }, secret)).toBe(false);
	expect(contract.eventName(signed('unexpected'))).toBeNull();
	expect(contract.eventName({ ...req, rawBody: '{' })).toBeNull();
});
it('answers only challenges with the configured verification token', () => {
	const req = signed();
	expect(contract.handshake!(req, secret)).toBeNull();
	const ask = (verification_token: string) =>
		contract.handshake!(
			{ ...req, query: { challenge: 'challenge', verification_token } },
			secret,
		);
	expect(ask(secret)?.status).toBe(401);
	expect(ask('verification-value')).toEqual({
		status: 200,
		body: { challenge: 'challenge' },
	});
});
it.each(ExtApiV2DataType.options)(
	'routes every documented operation on %s',
	async (type) => {
		for (const event of WebhookOperation.options) {
			const req = signed(type, event);
			const name = names[type];
			expect(contract.eventName(req)).toBe('summary.' + name);
			const handler: CorsairWebhook<
				OuraContext,
				OuraWebhookPayload,
				OuraWebhookPayload
			> = plugin.webhooks!.summary[name];
			expect(handler.match({ headers: req.headers, body: req.rawBody })).toBe(
				true,
			);
			const payload = JSON.parse(req.rawBody);
			const result = await handler.handler({ key: secret } as OuraContext, {
				...req,
				payload,
			});
			expect(result).toMatchObject({ success: true, data: payload });
		}
	},
);

it('rejects tampering before a hook can skip a delivery', async () => {
	const before = jest.fn((ctx, args) => ({ ctx, args, continue: false }));
	const app = createCorsair({
		plugins: [
			oura({
				webhookSecret: secret,
				webhookHooks: { summary: { workout: { before } } },
			}),
		],
	});
	const req = signed('workout');
	await expect(
		processWebhook(app, req.headers, req.rawBody + ' '),
	).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	expect(before).not.toHaveBeenCalled();
	await expect(
		processWebhook(app, req.headers, req.rawBody),
	).resolves.toMatchObject({ response: { success: true } });
	expect(before).toHaveBeenCalledTimes(1);
});

it('requires the signed Oura user on the selected OAuth account before either hook', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'oura', 'west');
		await db
			.insertInto('corsair_accounts')
			.values({
				id: 'default-account',
				integration_id: 'oura-integration',
				tenant_id: 'default',
				created_at: new Date(),
				updated_at: new Date(),
				config: {},
			})
			.execute();
		const before = jest.fn((ctx, args) => ({
			ctx,
			args,
			passToAfter: 'verified',
		}));
		const after = jest.fn();
		const app = createCorsair({
			plugins: [
				oura({
					authType: 'oauth_2',
					webhookHooks: { summary: { workout: { before, after } } },
				}),
			],
			database: db,
			kek: Buffer.alloc(32, 8).toString('base64'),
			multiTenancy: true,
		});
		await app.keys.oura.issue_new_dek();
		await app.keys.oura.set_client_secret(secret);
		const fallback = app.withTenant('default').oura.keys;
		await fallback.issue_new_dek();
		const keys = app.withTenant('west').oura.keys;
		await keys.issue_new_dek();
		const req = signed('workout');
		const deliver = () =>
			processWebhook(app, req.headers, req.rawBody, { tenantId: 'west' });
		await expect(deliver()).resolves.toMatchObject({
			response: { success: false, statusCode: 403 },
		});
		await expect(
			processWebhook(app, req.headers, req.rawBody),
		).resolves.toMatchObject({ response: { success: false, statusCode: 403 } });
		await keys.set_user_id('another-user');
		await expect(deliver()).resolves.toMatchObject({
			response: { success: false, statusCode: 403 },
		});
		expect(before).not.toHaveBeenCalled();
		expect(after).not.toHaveBeenCalled();
		await keys.set_user_id('user');
		await fallback.set_user_id('different-user');
		await expect(
			processWebhook(app, req.headers, req.rawBody, { tenantId: 'default' }),
		).resolves.toMatchObject({ response: { success: false, statusCode: 403 } });
		expect(before).not.toHaveBeenCalled();
		await expect(
			processWebhook(app, req.headers, req.rawBody),
		).resolves.toMatchObject({ response: { success: true } });
		expect(before).toHaveBeenCalledTimes(1);
		expect(after).toHaveBeenCalledWith(
			expect.objectContaining({ tenantId: 'west' }),
			expect.objectContaining({ success: true }),
			'verified',
		);
		expect(await db.selectFrom('corsair_events').selectAll().execute()).toEqual(
			[],
		);
	} finally {
		cleanup();
	}
});

it('records a completed legacy daily delivery only after verification', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'oura', 'default');
		const app = createCorsair({
			plugins: [oura({ authType: 'api_key', webhookSecret: secret })],
			database: db,
			kek: Buffer.alloc(32, 8).toString('base64'),
		});
		await app.keys.oura.issue_new_dek();
		await app.oura.keys.issue_new_dek();
		await app.oura.keys.set_user_id('user');
		const req = signed();
		await processWebhook(app, req.headers, req.rawBody + ' ');
		await expect(
			processWebhook(app, req.headers, req.rawBody),
		).resolves.toMatchObject({ response: { success: true } });
		expect(
			await db
				.selectFrom('corsair_events')
				.select(['event_type', 'status'])
				.execute(),
		).toEqual([{ event_type: 'oura.webhook.dailySleep', status: 'completed' }]);
	} finally {
		cleanup();
	}
});
