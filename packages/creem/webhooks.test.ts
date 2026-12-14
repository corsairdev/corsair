import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { creem } from './index';
import { creemWebhookSchemas, matchWebhook, webhookContract } from './webhooks';

function fixture(event: string) {
	const expected = {
		eventType: event,
		id: 'evt_1',
		created_at: 1789430400123,
		object:
			event === 'marketplace.grant.requested'
				? {
						storeId: 'sto_1',
						grantId: 'grant_1',
						operationId: 'op_1',
						action: 'provision',
						deadlineAt: '2026-11-23T14:00:00.000Z',
						listingId: 'listing_1',
						productId: 'prod_1',
						order: {
							id: 'ord_1',
							status: 'paid',
							amountMinor: 2000,
							currency: 'USD',
							transactionId: 'txn_1',
							paidAt: '2026-11-22T14:00:00.000Z',
						},
					}
				: { id: 'resource_1' },
	};
	return {
		expected,
		payload: {
			...expected,
			private: 'private',
			object: {
				...expected.object,
				email: 'private',
				secret: 'private',
				body: 'private',
			},
		},
	};
}
const secret = Buffer.alloc(32, 3).toString('hex');
const wrongSecret = Buffer.alloc(32, 8).toString('hex');
function signed(rawBody: string) {
	const headers = {
		'creem-signature': createHmac('sha256', secret)
			.update(rawBody)
			.digest('hex'),
	};
	return { headers, rawBody, query: {}, url: 'https://example.test' };
}
const routes = [
	['checkout.completed', 'checkout.completed'],
	['refund.created', 'refund.created'],
	['dispute.created', 'dispute.created'],
	['subscription.active', 'subscription.active'],
	['subscription.trialing', 'subscription.trialing'],
	['subscription.canceled', 'subscription.canceled'],
	['subscription.scheduled_cancel', 'subscription.scheduledCancel'],
	['subscription.paid', 'subscription.paid'],
	['subscription.expired', 'subscription.expired'],
	['subscription.unpaid', 'subscription.unpaid'],
	['subscription.update', 'subscription.update'],
	['subscription.past_due', 'subscription.pastDue'],
	['subscription.paused', 'subscription.paused'],
	['customer_credits.exhausted', 'customerCredits.exhausted'],
	['credits.granted', 'credits.granted'],
	['credits.consumed', 'credits.consumed'],
	['credits.reversed', 'credits.reversed'],
	['credits.auto_recharged', 'credits.autoRecharged'],
	['marketplace.grant.requested', 'marketplace.grantRequested'],
] as const;
it.each(routes)(
	'authenticates %s and dispatches %s through Hub',
	async (type, action) => {
		const { payload, expected } = fixture(type);
		const req = signed(JSON.stringify(payload, null, 2));
		expect(matchWebhook({ ...req, body: req.rawBody })).toBe(true);
		expect(webhookContract.verify(req, secret)).toBe(true);
		expect(webhookContract.eventName(req)).toBe(action);
		expect(creemWebhookSchemas[action].payload.parse(payload)).toEqual(
			expected,
		);
		const app = createCorsair({ plugins: [creem()] });
		expect(
			await processWebhook(app, {}, req.rawBody, undefined, {
				plugin: 'creem',
				hubVerified: true,
			}),
		).toMatchObject({
			plugin: 'creem',
			action,
			response: { success: true },
		});
	},
);

const { payload } = fixture('checkout.completed');
it('rejects altered bytes, missing or ambiguous headers and wrong secrets', () => {
	const req = signed(JSON.stringify(payload, null, 2));
	expect(
		webhookContract.verify(
			{ ...req, rawBody: JSON.stringify(payload) },
			secret,
		),
	).toBe(false);
	expect(webhookContract.verify({ ...req, headers: {} }, secret)).toBe(false);
	expect(webhookContract.verify(req, '')).toBe(false);
	expect(webhookContract.verify(req, wrongSecret)).toBe(false);
	const duplicate = {
		...req.headers,
		'CREEM-SIGNATURE': req.headers['creem-signature'],
	};
	expect(webhookContract.verify({ ...req, headers: duplicate }, secret)).toBe(
		false,
	);
	expect(
		matchWebhook({
			headers: { 'creem-signature': ['x', 'y'] },
			body: payload,
		}),
	).toBe(false);
	for (const body of ['{', null, { event: 'constructor' }]) {
		expect(matchWebhook({ headers: req.headers, body })).toBe(false);
	}
});

it('uses the account signing secret and never trusts a flag inside a delivery', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'creem');
		const app = createCorsair({
			plugins: [creem()],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.creem.keys.issue_new_dek();
		await app.creem.keys.set_webhook_signature(secret);
		const req = signed(
			JSON.stringify({ ...payload, hubVerified: true }, null, 2),
		);
		expect(await processWebhook(app, req.headers, req.rawBody)).toMatchObject({
			plugin: 'creem',
			action: 'checkout.completed',
			response: { success: true },
		});
		expect(
			(await processWebhook(app, req.headers, req.rawBody + ' ')).response,
		).toMatchObject({ success: false, statusCode: 401 });
		expect(
			(
				await processWebhook(app, {}, req.rawBody, undefined, {
					plugin: 'creem',
				})
			).response,
		).toMatchObject({ success: false, statusCode: 401 });
		const invalid = signed(JSON.stringify({ eventType: 'checkout.completed' }));
		expect(
			(await processWebhook(app, invalid.headers, invalid.rawBody)).response,
		).toMatchObject({ success: false, statusCode: 400 });
		expect(
			(
				await processWebhook(app, {}, invalid.rawBody, undefined, {
					plugin: 'creem',
					hubVerified: true,
				})
			).response,
		).toMatchObject({ success: false, statusCode: 400 });
	} finally {
		cleanup();
	}
});

it('validates signed events before caller hooks and validates edited payloads again', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'creem');
		const before = jest.fn(),
			after = jest.fn();
		const app = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			plugins: [
				creem({
					webhookHooks: {
						checkout: {
							completed: {
								before(ctx, args) {
									before();
									return {
										ctx: { ...ctx, key: 'hook-working-key' },
										args: { ...args, payload: { ...args.payload, id: '' } },
									};
								},
								after,
							},
						},
					},
				}),
			],
		});
		await app.creem.keys.issue_new_dek();
		await app.creem.keys.set_webhook_signature(secret);
		const req = signed(JSON.stringify(payload));
		expect(
			(await processWebhook(app, req.headers, req.rawBody + ' ')).response,
		).toMatchObject({ statusCode: 401 });
		expect(before).not.toHaveBeenCalled();
		expect(
			(await processWebhook(app, req.headers, req.rawBody)).response,
		).toMatchObject({ statusCode: 400 });
		expect(before).toHaveBeenCalledTimes(1);
		expect(after).not.toHaveBeenCalled();
	} finally {
		cleanup();
	}
});

it.each(['top_up', 'revoke', 'revoke_credit'])(
	'retains marketplace grant routing for %s',
	(action) => {
		const { expected } = fixture('marketplace.grant.requested');
		const data = {
			...expected,
			object: {
				...expected.object,
				action,
				deadlineAt: null,
				reason: 'refund',
				test: true,
			},
		};
		const schema = creemWebhookSchemas['marketplace.grantRequested'].payload;
		expect(schema.parse(data)).toEqual(data);
		expect(
			schema.safeParse({
				...data,
				object: { ...data.object, grantId: undefined },
			}).success,
		).toBe(false);
	},
);

it('passes signed marketplace orders with null payment fields through hooks', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'creem');
		const before = jest.fn(),
			after = jest.fn();
		const app = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			plugins: [
				creem({
					webhookHooks: {
						marketplace: {
							grantRequested: {
								before(ctx, args) {
									before(args.payload);
									return { ctx, args };
								},
								after(_ctx, res) {
									after(res.data);
								},
							},
						},
					},
				}),
			],
		});
		await app.creem.keys.issue_new_dek();
		await app.creem.keys.set_webhook_signature(secret);
		const { expected } = fixture('marketplace.grant.requested');
		const payload = {
			...expected,
			object: {
				...expected.object,
				order: { ...expected.object.order, transactionId: null, paidAt: null },
			},
		};
		const req = signed(JSON.stringify(payload));
		const result = await processWebhook(app, req.headers, req.rawBody);
		expect(result.response?.success).toBe(true);
		expect(before).toHaveBeenCalledWith(payload);
		expect(after).toHaveBeenCalledWith(payload);
	} finally {
		cleanup();
	}
});
