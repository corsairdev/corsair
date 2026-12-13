import { createHmac, randomBytes } from 'node:crypto';

const secret = 'subscription-key';
const event = {
	id: 'whd_01ja2y6k7q9w4v8t5r3n1m0p2z',
	event: 'screenshot.completed',
	data: { job_id: '631442883836252160', status: 'completed', sandbox: true },
};
const raw = JSON.stringify(
	{
		...event,
		data: {
			...event.data,
			download: 'https://private.invalid/',
			title: 'private',
		},
	},
	null,
	2,
);
const query = {};
const credential = 'x-screenshotbase-signature';
function signed(body = raw, offset = 0) {
	const stamp = String(Math.floor(Date.now() / 1000) + offset);
	return {
		'x-screenshotbase-timestamp': stamp,
		[credential]:
			'v1=' +
			createHmac('sha256', secret)
				.update(stamp + '.' + body)
				.digest('hex'),
	};
}
const headers = signed();
it('honors clock skew and overlapping signatures during rotation', () => {
	const now = jest.spyOn(Date, 'now').mockReturnValue(1700000000000);
	try {
		const headers = signed();
		for (const offset of [-300, 300])
			expect(
				webhookContract.verify(
					{ headers: signed(raw, offset), rawBody: raw, query, url: '' },
					secret,
				),
			).toBe(true);
		const req = { headers, rawBody: raw, query, url: '' };
		for (const offset of [-301, 301])
			expect(
				webhookContract.verify(
					{ ...req, headers: signed(raw, offset) },
					secret,
				),
			).toBe(false);
		expect(
			webhookContract.verify(
				{
					...req,
					headers: {
						...headers,
						[credential]: 'v1=' + '0'.repeat(64) + ', ' + headers[credential],
					},
				},
				secret,
			),
		).toBe(true);
	} finally {
		now.mockRestore();
	}
});

const invalidQuery = {};
const invalidBody = '{}';
it('requires the event and terminal status to agree', () => {
	const req = { headers, rawBody: raw, query, url: '' };
	const failed = { ...event, event: 'screenshot.failed' };
	expect(
		webhookContract.eventName({ ...req, rawBody: JSON.stringify(failed) }),
	).toBeNull();
	const body = JSON.stringify({
		...failed,
		data: { ...event.data, status: 'failed' },
	});
	expect(webhookContract.eventName({ ...req, rawBody: body })).toBe(
		'screenshot.failed',
	);
	expect(
		webhookContract.verify(
			{ ...req, headers: signed(body), rawBody: body },
			secret,
		),
	).toBe(true);
});

import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { screenshotbase } from './index';
import { webhookContract } from './webhooks';

// Load the same SDK source as the package's Jest mappings, including this PR's provider registration.
const { processWebhook } =
	require('../corsair/webhooks') as typeof import('corsair');
it('dispatches only the authenticated account and exposes minimal data', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'screenshotbase');
		const after = jest.fn();
		const client = createCorsair({
			plugins: [
				screenshotbase({
					key: 'fallback',
					webhookHooks: { screenshot: { completed: { after } } },
				}),
			],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		const account = client.screenshotbase;
		const deliver = () => processWebhook(client, headers, raw, query);
		await account.keys.issue_new_dek();
		expect((await deliver()).response?.success).toBe(false);
		await account.keys.set_webhook_secret('unrelated-account');
		expect((await deliver()).response?.success).toBe(false);
		await account.keys.set_webhook_secret(secret);
		await expect(account.api.account.quota({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		const handler = account.webhooks.screenshot.completed.handler;
		const request = { headers, rawBody: raw, payload: {}, query };
		for (const bad of [
			{},
			{ [credential]: 'bad', hubVerified: 'true' },
			{ ...headers, [credential]: [headers[credential]] },
			{ ...headers, [credential.toUpperCase()]: headers[credential] },
		]) {
			expect(
				(
					await handler({
						...request,
						headers: bad,
						payload: { hubVerified: true },
					})
				).success,
			).toBe(false);
		}
		expect(
			(
				await handler({
					...request,
					rawBody: invalidBody,
					query: invalidQuery,
					hubVerified: true,
				})
			).success,
		).toBe(false);
		expect((await handler({ ...request, rawBody: raw + ' ' })).success).toBe(
			false,
		);
		expect(after).not.toHaveBeenCalled();
		expect(
			webhookContract.eventName({ headers, rawBody: raw, query, url: '' }),
		).toBe('screenshot.completed');
		expect(
			webhookContract.verify({ headers, rawBody: raw, query, url: '' }, secret),
		).toBe(true);
		expect(await deliver()).toMatchObject({
			plugin: 'screenshotbase',
			action: 'screenshot.completed',
			response: { success: true },
		});
		expect(after.mock.calls[0]?.[1].data).toEqual(event);
		await account.keys.set_webhook_secret('unrelated-account');
		expect((await deliver()).response?.success).toBe(false);
		expect(
			await processWebhook(client, {}, raw, query, {
				plugin: 'screenshotbase',
				hubVerified: true,
			}),
		).toMatchObject({ response: { success: true } });
		expect(after).toHaveBeenCalledTimes(2);
	} finally {
		cleanup();
	}
});
it('binds a delivery to the explicitly selected account', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'screenshotbase', 'studio');
		const row = await db
			.selectFrom('corsair_accounts')
			.selectAll()
			.executeTakeFirstOrThrow();
		await db
			.insertInto('corsair_accounts')
			.values({ ...row, id: 'second-account' })
			.execute();
		const client = createCorsair({
			plugins: [screenshotbase()],
			database: db,
			kek: randomBytes(32).toString('base64'),
			multiTenancy: true,
			multiAccount: true,
		});
		for (const [accountId, value] of [
			[row.id, secret],
			['second-account', 'unrelated-account'],
		] as const) {
			const account = client.withTenant('studio', {
				accounts: { screenshotbase: accountId },
			}).screenshotbase;
			await account.keys.issue_new_dek();
			await account.keys.set_webhook_secret(value);
		}
		for (const accountId of [row.id, 'second-account']) {
			const result = await processWebhook(
				client,
				headers,
				raw,
				{ ...query, tenantId: 'studio' },
				{ accountId, accountRequired: true },
			);
			expect(result.response?.success).toBe(accountId === row.id);
		}
	} finally {
		cleanup();
	}
});
