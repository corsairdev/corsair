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
