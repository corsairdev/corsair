import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import {
	createCorsair,
	decryptConfig,
	decryptDEK,
	encryptConfig,
} from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { surge } from './index';
import { matchWebhook, surgeWebhookSchemas, webhookContract } from './webhooks';

function fixture(event: string) {
	const expected = {
		id: 'event_1',
		type: event,
		account_id: 'acct_1',
		timestamp: '2026-12-14T00:00:00Z',
		data:
			event === 'call_flow_event.created'
				? { call: { id: 'call_1' } }
				: { id: 'resource_1' },
	};
	return {
		expected,
		payload: {
			...expected,
			private: 'private',
			data: {
				...expected.data,
				email: 'private',
				secret: 'private',
				body: 'private',
			},
		},
	};
}
const secret = 'whsec_' + Buffer.alloc(32, 3).toString('base64');
const wrongSecret = 'whsec_' + Buffer.alloc(32, 8).toString('base64');
function signed(
	rawBody: string,
	timestamp = String(Math.floor(Date.now() / 1000)),
) {
	const id = 'evt_1';
	const hash = createHmac('sha256', Buffer.alloc(32, 3))
		.update(id + '.' + timestamp + '.' + rawBody)
		.digest('base64');
	const headers = {
		'webhook-id': id,
		'webhook-timestamp': timestamp,
		'webhook-signature': 'v1,previous v1,' + hash,
	};
	return { headers, rawBody, query: {}, url: 'https://example.test' };
}
const routes = [
	['call.ended', 'call.ended'],
	['call_flow_event.created', 'callFlowEvent.created'],
	['caller_id_name.approved', 'callerIdName.approved'],
	['caller_id_name.rejected', 'callerIdName.rejected'],
	['caller_id_name.submitted', 'callerIdName.submitted'],
	['campaign.approved', 'campaign.approved'],
	['campaign.rejected', 'campaign.rejected'],
	['campaign.submitted', 'campaign.submitted'],
	['campaign.warning', 'campaign.warning'],
	['contact.opted_in', 'contact.optedIn'],
	['contact.opted_out', 'contact.optedOut'],
	['conversation.created', 'conversation.created'],
	['link.followed', 'link.followed'],
	['message.delivered', 'message.delivered'],
	['message.failed', 'message.failed'],
	['message.received', 'message.received'],
	['message.sent', 'message.sent'],
	['number_import.failed', 'numberImport.failed'],
	['phone_number.attached_to_campaign', 'phoneNumber.attachedToCampaign'],
	['phone_number.imported', 'phoneNumber.imported'],
	['recording.completed', 'recording.completed'],
	['voicemail.received', 'voicemail.received'],
] as const;
it.each(routes)(
	'authenticates %s and dispatches %s through Hub',
	async (type, action) => {
		const { payload, expected } = fixture(type);
		const req = signed(JSON.stringify(payload, null, 2));
		expect(matchWebhook({ ...req, body: req.rawBody })).toBe(true);
		expect(webhookContract.verify(req, secret)).toBe(true);
		expect(webhookContract.eventName(req)).toBe(action);
		expect(surgeWebhookSchemas[action].payload.parse(payload)).toEqual(
			expected,
		);
		const app = createCorsair({ plugins: [surge()] });
		expect(
			await processWebhook(app, {}, req.rawBody, undefined, {
				plugin: 'surge',
				hubVerified: true,
			}),
		).toMatchObject({
			plugin: 'surge',
			action,
			response: { success: true },
		});
	},
);

const { payload } = fixture('call.ended');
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
		'WEBHOOK-SIGNATURE': req.headers['webhook-signature'],
	};
	expect(webhookContract.verify({ ...req, headers: duplicate }, secret)).toBe(
		false,
	);
	expect(
		matchWebhook({
			headers: { 'webhook-signature': ['x', 'y'] },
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
		await createIntegrationAndAccount(db, 'surge');
		const app = createCorsair({
			plugins: [surge()],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.surge.keys.issue_new_dek();
		await app.surge.keys.set_webhook_signature(secret);
		await app.surge.keys.set_webhook_account_id('acct_1');
		const req = signed(
			JSON.stringify({ ...payload, hubVerified: true }, null, 2),
		);
		expect(await processWebhook(app, req.headers, req.rawBody)).toMatchObject({
			plugin: 'surge',
			action: 'call.ended',
			response: { success: true },
		});
		expect(
			(await processWebhook(app, req.headers, req.rawBody + ' ')).response,
		).toMatchObject({ success: false, statusCode: 401 });
		expect(
			(
				await processWebhook(app, {}, req.rawBody, undefined, {
					plugin: 'surge',
				})
			).response,
		).toMatchObject({ success: false, statusCode: 401 });
		const invalid = signed(JSON.stringify({ type: 'call.ended' }));
		expect(
			(await processWebhook(app, invalid.headers, invalid.rawBody)).response,
		).toMatchObject({ success: false, statusCode: 400 });
		expect(
			(
				await processWebhook(app, {}, invalid.rawBody, undefined, {
					plugin: 'surge',
					hubVerified: true,
				})
			).response,
		).toMatchObject({ success: false, statusCode: 400 });
	} finally {
		cleanup();
	}
});

it('rejects stale deliveries even if signed', () => {
	expect(
		webhookContract.verify(
			signed(JSON.stringify(payload), '1700000000'),
			secret,
		),
	).toBe(false);
});

it('validates signed events before caller hooks and validates edited payloads again', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'surge');
		const before = jest.fn(),
			after = jest.fn();
		const app = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			plugins: [
				surge({
					webhookHooks: {
						call: {
							ended: {
								before(ctx, args) {
									before();
									return {
										ctx,
										args: {
											...args,
											payload: { ...args.payload, account_id: '' },
										},
									};
								},
								after,
							},
						},
					},
				}),
			],
		});
		await app.surge.keys.issue_new_dek();
		await app.surge.keys.set_webhook_signature(secret);
		await app.surge.keys.set_webhook_account_id('acct_1');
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

it('keeps event and resource IDs separate in after hooks', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [surge({ webhookHooks: { call: { ended: { after } } } })],
	});
	await processWebhook(app, {}, JSON.stringify(payload), undefined, {
		plugin: 'surge',
		hubVerified: true,
	});
	expect(after.mock.calls[0]?.[1]?.data).toEqual({
		id: 'event_1',
		type: 'call.ended',
		account_id: 'acct_1',
		timestamp: payload.timestamp,
		data: { id: 'resource_1' },
	});
});

it('routes by the signed Surge account, rejecting missing, conflicting and ambiguous links before hooks', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'surge');
		const original = await db
			.selectFrom('corsair_accounts')
			.selectAll()
			.executeTakeFirstOrThrow();
		await db
			.insertInto('corsair_accounts')
			.values({ ...original, id: 'second-row', tenant_id: 'second' })
			.execute();
		const after = jest.fn(),
			before = jest.fn();
		const make = (resolveWebhookAccount?: (id: string) => string | null) =>
			createCorsair({
				database: db,
				multiTenancy: true,
				multiAccount: true,
				kek: Buffer.alloc(32, 7).toString('base64'),
				plugins: [
					surge({
						resolveWebhookAccount,
						webhookHooks: {
							call: {
								ended: {
									async before(ctx, args) {
										before(ctx.tenantId, await ctx.$getAccountId());
										return { ctx: { ...ctx, key: 'hook-working-key' }, args };
									},
									async after(ctx) {
										after(ctx.tenantId, await ctx.$getAccountId());
									},
								},
							},
						},
					}),
				],
			});
		const app = make((id) => (id === 'acct_1' ? 'second-row' : null));
		for (const [tenant, id] of [
			['default', 'other'],
			['second', 'acct_1'],
		] as const) {
			const keys = app.withTenant(tenant).surge.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_signature(secret);
			await keys.set_webhook_account_id(id);
		}
		const req = signed(JSON.stringify(payload));
		expect(
			(await processWebhook(app, req.headers, req.rawBody)).response?.success,
		).toBe(true);
		expect(before).toHaveBeenCalledWith('second', 'second-row');
		expect(after).toHaveBeenCalledWith('second', 'second-row');
		const unknown = signed(
			JSON.stringify({ ...payload, account_id: 'missing' }),
		);
		for (const result of [
			await processWebhook(app, unknown.headers, unknown.rawBody),
			await processWebhook(app, req.headers, req.rawBody, {
				tenantId: 'default',
			}),
			await processWebhook(make(), req.headers, req.rawBody),
			await processWebhook(
				make(() => null),
				req.headers,
				req.rawBody,
			),
		])
			expect(result.response).toMatchObject({
				success: false,
				statusCode: 403,
			});
		await app.withTenant('default').surge.keys.set_webhook_account_id('acct_1');
		expect(
			(await processWebhook(make(), req.headers, req.rawBody)).response
				?.statusCode,
		).toBe(403);
		expect(before).toHaveBeenCalledTimes(1);
		expect(after).toHaveBeenCalledTimes(1);
	} finally {
		cleanup();
	}
});

it.each([
	[false, false],
	[true, false],
	[false, true],
	[true, true],
] as const)(
	'follows a reconnected Surge account on a retained client (resolver %s, after only %s)',
	async (mapped, afterOnly) => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'surge');
			const original = await db
				.selectFrom('corsair_accounts')
				.selectAll()
				.executeTakeFirstOrThrow();
			let target = original.id;
			const before = jest.fn(),
				after = jest.fn();
			const build = () =>
				createCorsair({
					database: db,
					kek: Buffer.alloc(32, 7).toString('base64'),
					plugins: [
						surge({
							resolveWebhookAccount: mapped ? () => target : undefined,
							webhookHooks: {
								call: {
									ended: {
										before: afterOnly
											? undefined
											: async (ctx, args) => {
													before(await ctx.$getAccountId());
													return { ctx, args };
												},
										async after(ctx) {
											after(await ctx.$getAccountId());
										},
									},
								},
							},
						}),
					],
				});
			const client = build();
			const setup = async (app: ReturnType<typeof build>) => {
				await app.surge.keys.issue_new_dek();
				await app.surge.keys.set_webhook_signature(secret);
				await app.surge.keys.set_webhook_account_id('acct_1');
			};
			await setup(client);
			const req = signed(JSON.stringify(payload));
			const deliver = async () =>
				(await processWebhook(client, req.headers, req.rawBody)).response;
			expect(
				(await processWebhook(client, req.headers, req.rawBody + ' ')).response,
			).toMatchObject({ success: false, statusCode: 401 });
			expect(await deliver()).toMatchObject({ success: true });
			expect(after.mock.calls).toEqual([[original.id]]);
			await db
				.deleteFrom('corsair_accounts')
				.where('id', '=', original.id)
				.execute();
			const replacement = 'reconnected-row';
			await db
				.insertInto('corsair_accounts')
				.values({ ...original, id: replacement })
				.execute();
			const fresh = build();
			await setup(fresh);
			if (mapped) {
				// A resolver that still points to the deleted row must fail closed.
				expect(await deliver()).toMatchObject({
					success: false,
					statusCode: 403,
				});
				target = replacement;
			}
			expect(await deliver()).toMatchObject({ success: true });
			await fresh.surge.keys.set_webhook_account_id('unrelated');
			expect(await deliver()).toMatchObject({
				success: false,
				statusCode: 403,
			});
			const accepted = [[original.id], [replacement]];
			expect(before.mock.calls).toEqual(afterOnly ? [] : accepted);
			expect(after.mock.calls).toEqual(accepted);
		} finally {
			cleanup();
		}
	},
);

it('does not switch the accepted account between before and after', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'surge');
		const replacement = 'replacement';
		const before = jest.fn(),
			after = jest.fn();
		const app = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			plugins: [
				surge({
					webhookHooks: {
						call: {
							ended: {
								async before(ctx, args) {
									const id = await ctx.$getAccountId();
									before(id);
									if (id !== replacement) {
										// Simulate reconnection to a new row carrying the same credentials.
										await db
											.updateTable('corsair_accounts')
											.set({ id: replacement })
											.where('id', '=', id)
											.execute();
									}
									return { ctx, args, passToAfter: 'verified' };
								},
								async after(ctx, _response, marker) {
									after(await ctx.$getAccountId(), marker);
								},
							},
						},
					},
				}),
			],
		});
		await app.surge.keys.issue_new_dek();
		await app.surge.keys.set_webhook_signature(secret);
		await app.surge.keys.set_webhook_account_id('acct_1');
		const req = signed(JSON.stringify(payload));
		const deliver = async () =>
			(await processWebhook(app, req.headers, req.rawBody)).response;
		expect(await deliver()).toMatchObject({ success: false, statusCode: 403 });
		expect(after).not.toHaveBeenCalled();
		expect(await deliver()).toMatchObject({ success: true });
		expect(before.mock.calls).toEqual([['surge-account'], [replacement]]);
		expect(after.mock.calls).toEqual([[replacement, 'verified']]);
	} finally {
		cleanup();
	}
});

it('returns the first refusal instead of running only the after hook on a second lookup', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'surge');
		const row = (
			await db
				.selectFrom('corsair_accounts')
				.select('id')
				.executeTakeFirstOrThrow()
		).id;
		let lookups = 0;
		const before = jest.fn(),
			after = jest.fn();
		const app = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			plugins: [
				surge({
					// The mapping appears between the guard's lookup and a retry.
					resolveWebhookAccount: () => (lookups++ === 0 ? null : row),
					webhookHooks: {
						call: {
							ended: {
								async before(ctx, args) {
									before(await ctx.$getAccountId());
									return { ctx, args };
								},
								async after(ctx) {
									after(await ctx.$getAccountId());
								},
							},
						},
					},
				}),
			],
		});
		await app.surge.keys.issue_new_dek();
		await app.surge.keys.set_webhook_signature(secret);
		await app.surge.keys.set_webhook_account_id('acct_1');
		const req = signed(JSON.stringify(payload));
		const deliver = async () =>
			(await processWebhook(app, req.headers, req.rawBody)).response;
		expect(await deliver()).toMatchObject({ success: false, statusCode: 403 });
		expect(lookups).toBe(1);
		expect(before).not.toHaveBeenCalled();
		expect(after).not.toHaveBeenCalled();
		expect(await deliver()).toMatchObject({ success: true });
		expect(before.mock.calls).toEqual([[row]]);
		expect(after.mock.calls).toEqual([[row]]);
	} finally {
		cleanup();
	}
});

it('rechecks a scoped delivery against the live binding after a reconnect during the hook', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'surge');
		const kek = Buffer.alloc(32, 7).toString('base64');
		const original = (
			await db
				.selectFrom('corsair_accounts')
				.select('id')
				.executeTakeFirstOrThrow()
		).id;
		const replacement = 'reconnected-row';
		let mapping = original;
		const before = jest.fn(),
			after = jest.fn();
		const app = createCorsair({
			database: db,
			kek,
			multiTenancy: true,
			multiAccount: true,
			plugins: [
				surge({
					resolveWebhookAccount: () => mapping,
					webhookHooks: {
						call: {
							ended: {
								async before(ctx, args) {
									const id = await ctx.$getAccountId();
									before(id);
									if (id !== replacement)
										// The same named account reconnects as a new row.
										await db
											.updateTable('corsair_accounts')
											.set({ id: replacement })
											.where('id', '=', id)
											.execute();
									return { ctx, args, passToAfter: 'kept' };
								},
								async after(ctx, _response, marker) {
									after(await ctx.$getAccountId(), marker);
								},
							},
						},
					},
				}),
			],
		});
		const keys = app.withTenant('default').surge.keys;
		await keys.issue_new_dek();
		await keys.set_webhook_signature(secret);
		await keys.set_webhook_account_id('acct_1');
		// Name the account so a scoped client follows it to the reconnected row.
		const stored = await db
			.selectFrom('corsair_accounts')
			.select(['config', 'dek'])
			.where('id', '=', original)
			.executeTakeFirstOrThrow();
		const dek = await decryptDEK(stored.dek as string, kek);
		const config =
			typeof stored.config === 'string'
				? JSON.parse(stored.config)
				: stored.config;
		const plain = await decryptConfig(config, dek);
		await db
			.updateTable('corsair_accounts')
			.set({
				config: await encryptConfig({ ...plain, account_ref: 'team' }, dek),
			})
			.where('id', '=', original)
			.execute();
		const scoped = app.withTenant('default', { accounts: { surge: 'team' } });
		const req = signed(JSON.stringify(payload));
		const deliver = async () =>
			(await processWebhook(scoped, req.headers, req.rawBody)).response;
		// The resolver still maps the signed account to the deleted row.
		expect(await deliver()).toMatchObject({ success: false, statusCode: 403 });
		expect(after).not.toHaveBeenCalled();
		mapping = replacement;
		expect(await deliver()).toMatchObject({ success: true });
		expect(before.mock.calls).toEqual([[original], [replacement]]);
		expect(after.mock.calls).toEqual([[replacement, 'kept']]);
	} finally {
		cleanup();
	}
});

it('ties the stored Surge account ID to the sole row that receives the delivery', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'surge');
		const app = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			plugins: [surge()],
		});
		const keys = app.surge.keys;
		await keys.issue_new_dek();
		await keys.set_webhook_signature(secret);
		await keys.set_webhook_account_id('acct_1');
		const original = await db
			.selectFrom('corsair_accounts')
			.selectAll()
			.executeTakeFirstOrThrow();
		const read = keys.get_webhook_account_id.bind(keys);
		let swap = true;
		// A reconnect to another Surge account lands right after the stored ID is read.
		jest.spyOn(keys, 'get_webhook_account_id').mockImplementation(async () => {
			const value = await read();
			if (swap) {
				swap = false;
				await db
					.deleteFrom('corsair_accounts')
					.where('id', '=', original.id)
					.execute();
				await db
					.insertInto('corsair_accounts')
					.values({ ...original, id: 'other-surge-account' })
					.execute();
			}
			return value;
		});
		const req = signed(JSON.stringify(payload));
		expect(
			(await processWebhook(app, req.headers, req.rawBody)).response,
		).toMatchObject({ success: false, statusCode: 403 });
		// A fresh delivery checks the replacement's own stored ID.
		const deliver = async () =>
			(await processWebhook(app, req.headers, req.rawBody)).response;
		await keys.set_webhook_account_id('acct_2');
		expect(await deliver()).toMatchObject({ success: false, statusCode: 403 });
		await keys.set_webhook_account_id('acct_1');
		expect(await deliver()).toMatchObject({ success: true });
	} finally {
		cleanup();
	}
});
