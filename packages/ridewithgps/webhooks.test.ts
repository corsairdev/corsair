import { readFileSync } from 'node:fs';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { processRideWithGPSBatch, ridewithgps } from './index';
import { webhookContract } from './webhooks';

// https://ridewithgps.com/api/v1/doc/webhooks.md, raw vendor example, digest computed separately with its Python recipe.
const headers = {
	'x-rwgps-signature':
		'1ea826e60332daa2b9b3e9c90367cf8eaee6a4311fcee1419f34039c0242c7a9',
};
const rawBody = readFileSync(__dirname + '/delivery.txt', 'utf8');
const request = {
	headers,
	rawBody,
	query: {},
	url: 'https://example.com/hook',
};
it('checks raw bytes and isolates mixed batches before running user hooks', async () => {
	expect(webhookContract.verify(request, 'fixture')).toBe(true);
	expect(
		webhookContract.verify({ ...request, rawBody: rawBody + ' ' }, 'fixture'),
	).toBe(false);
	expect(webhookContract.verify(request, 'wrong')).toBe(false);
	expect(webhookContract.eventName(request)).toBe('changes.received');
	const after = jest.fn();
	const client = createCorsair({
		plugins: [
			ridewithgps({
				userId: '3',
				webhookSecret: 'fixture',
				webhookHooks: {
					changes: {
						received: {
							after,
							before: (ctx, args) => {
								expect(args.rawBody).toBeUndefined();
								expect(args.payload.notifications).toHaveLength(1);
								return { ctx, args, continue: true };
							},
						},
					},
				},
			}),
		],
	});
	const received = await processWebhook(client, headers, rawBody);
	expect(received.response?.success).toBe(true);
	expect(after).toHaveBeenCalledTimes(1);
	expect(after.mock.calls[0][1].data.notifications).toEqual([
		{
			user_id: 3,
			item_type: 'event_participant',
			action: 'created',
			event: { id: 301 },
			status: 'participant',
			item_id: null,
			item_user_id: 42,
			collection: null,
		},
	]);
	await processWebhook(client, headers, rawBody + ' ');
	expect(after).toHaveBeenCalledTimes(1);
});

it.each([headers, new Headers(headers)])(
	'looks up every distinct rider and acknowledges authenticated empty selections %#',
	async (inputHeaders) => {
		const before = jest.fn((ctx, args) => ({ ctx, args, continue: true }));
		const after = jest.fn();
		const plugin = ridewithgps({
			webhookSecret: 'fixture',
			userId: '3',
			webhookHooks: { changes: { received: { before, after } } },
		});
		const ids = [
			...new Set<string>(
				JSON.parse(rawBody).notifications.map((n: { user_id: number }) =>
					String(n.user_id),
				),
			),
		];
		const client = createCorsair({ plugins: [plugin] });
		const results = await processRideWithGPSBatch(
			client,
			inputHeaders,
			rawBody,
			'fixture',
		);
		expect(results.map((r) => r.rider)).toEqual(ids);
		for (const rider of ids)
			expect(
				plugin.pluginTenantWebhookMatcher!({
					headers,
					body: rawBody,
					query: { rider },
				}),
			).toEqual({ linkType: 'rwgps_user_id', externalId: rider });
		expect(results.every((r) => r.response?.success)).toBe(true);
		expect(before).toHaveBeenCalledTimes(1);
		expect(after).toHaveBeenCalledTimes(1);
		await expect(
			processRideWithGPSBatch(client, headers, rawBody, 'wrong'),
		).rejects.toThrow('signature');
	},
);

import { createHmac, randomBytes } from 'node:crypto';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';

it('routes one signed batch through the saved accounts of two tenants without leaking changes', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'ridewithgps', 'west');
		const first = await db
			.selectFrom('corsair_accounts')
			.selectAll()
			.executeTakeFirstOrThrow();
		await db
			.insertInto('corsair_accounts')
			.values({ ...first, id: 'east-account', tenant_id: 'east' })
			.execute();
		const before = jest.fn((ctx, args) => ({ ctx, args, continue: true }));
		const after = jest.fn();
		const client = createCorsair({
			database: db,
			kek: randomBytes(32).toString('base64'),
			multiTenancy: true,
			plugins: [
				ridewithgps({
					webhookHooks: { changes: { received: { before, after } } },
				}),
			],
		});
		await client.keys.ridewithgps.issue_new_dek();
		const riders = [
			['west', '1'],
			['east', '2'],
		] as const;
		for (const [tenant, rider] of riders) {
			const keys = client.withTenant(tenant).ridewithgps.keys;
			await keys.issue_new_dek();
			await keys.set_rwgps_user_id(rider);
			await keys.set_webhook_secret('fixture');
		}
		const notifications = JSON.parse(rawBody).notifications.slice(0, 2);
		const batch = JSON.stringify({ notifications });
		const signed = {
			'x-rwgps-signature': createHmac('sha256', 'fixture')
				.update(batch)
				.digest('hex'),
		};
		const outcomes = await processRideWithGPSBatch(
			client,
			signed,
			batch,
			'fixture',
		);
		expect(outcomes.map((x) => x.response?.success)).toEqual([true, true]);
		expect(before).toHaveBeenCalledTimes(2);
		expect(after).toHaveBeenCalledTimes(2);
		for (const [tenant, rider] of riders) {
			const item = { user_id: Number(rider), item_id: 100 + Number(rider) };
			const incoming = before.mock.calls.find(
				([ctx]) => ctx.tenantId === tenant,
			)?.[1];
			const outgoing = after.mock.calls.find(
				([ctx]) => ctx.tenantId === tenant,
			)?.[1];
			expect(incoming.rawBody).toBeUndefined();
			expect(incoming.payload.notifications).toEqual([
				expect.objectContaining(item),
			]);
			expect(outgoing.data.notifications).toEqual([
				expect.objectContaining(item),
			]);
			// Core acknowledges fan-out without returning the individual payloads.
			expect(outcomes.find((x) => x.rider === rider)?.response).toEqual({
				success: true,
			});
		}
	} finally {
		cleanup();
	}
});
