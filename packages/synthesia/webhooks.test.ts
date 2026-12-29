import { createHmac, randomBytes } from 'node:crypto';

const secret = 'subscription-key';
const event = {
	type: 'video.completed',
	data: { id: '729d75e6-16ef-4d2d-9877-1ca32148c576', status: 'complete' },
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
const credential = 'synthesia-signature';
function signed(body = raw, seconds = 0) {
	const stamp = String(Math.floor(Date.now() / 1000) + seconds);
	return {
		'synthesia-timestamp': stamp,
		[credential]: createHmac('sha256', secret)
			.update(stamp + '.' + body)
			.digest('hex'),
	};
}
const headers = signed();
const invalidQuery = {};
const invalidBody = '{}';
it('checks time, status and failure routing', () => {
	const req = { headers, rawBody: raw, query, url: '' };
	for (const offset of [-601, 601])
		expect(
			webhookContract.verify({ ...req, headers: signed(raw, offset) }, secret),
		).toBe(false);
	expect(
		webhookContract.eventName({
			...req,
			rawBody: JSON.stringify({ ...event, type: 'video.failed' }),
		}),
	).toBeNull();
	const failed = JSON.stringify({
		type: 'video.failed',
		data: { ...event.data, status: 'error', message: 'private' },
	});
	expect(webhookContract.eventName({ ...req, rawBody: failed })).toBe(
		'video.failed',
	);
	expect(
		webhookContract.verify(
			{ ...req, rawBody: failed, headers: signed(failed) },
			secret,
		),
	).toBe(true);
});

import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { synthesia } from './index';
import { webhookContract } from './webhooks';

// Load the same SDK source as the package's Jest mappings, including this PR's provider registration.
const { processWebhook } =
	require('../corsair/webhooks') as typeof import('corsair');
it('dispatches only the authenticated account and exposes minimal data', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'synthesia');
		const after = jest.fn();
		const client = createCorsair({
			plugins: [
				synthesia({
					key: 'fallback',
					webhookHooks: { video: { completed: { after } } },
				}),
			],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		const account = client.synthesia;
		const deliver = () => processWebhook(client, headers, raw, query);
		await account.keys.issue_new_dek();
		expect((await deliver()).response?.success).toBe(false);
		await account.keys.set_webhook_secret('unrelated-account');
		expect((await deliver()).response?.success).toBe(false);
		await account.keys.set_webhook_secret(secret);
		await expect(
			account.api.videos.list({ limit: 5, offset: 0 }),
		).rejects.toBeInstanceOf(AuthMissingError);
		const handler = account.webhooks.video.completed.handler;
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
		).toBe('video.completed');
		expect(
			webhookContract.verify({ headers, rawBody: raw, query, url: '' }, secret),
		).toBe(true);
		expect(await deliver()).toMatchObject({
			plugin: 'synthesia',
			action: 'video.completed',
			response: { success: true },
		});
		expect(after.mock.calls[0]?.[1].data).toEqual(event);
		await account.keys.set_webhook_secret('unrelated-account');
		expect((await deliver()).response?.success).toBe(false);
		expect(
			await processWebhook(client, {}, raw, query, {
				plugin: 'synthesia',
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
		await createIntegrationAndAccount(db, 'synthesia', 'studio');
		const row = await db
			.selectFrom('corsair_accounts')
			.selectAll()
			.executeTakeFirstOrThrow();
		await db
			.insertInto('corsair_accounts')
			.values({ ...row, id: 'second-account' })
			.execute();
		const client = createCorsair({
			plugins: [synthesia()],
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
				accounts: { synthesia: accountId },
			}).synthesia;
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
