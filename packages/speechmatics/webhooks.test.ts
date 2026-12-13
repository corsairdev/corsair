import { randomBytes } from 'node:crypto';

const secret = 'batch-notification-token';
const event = { id: 'a1b2c3de45', status: 'done' };
const raw = '';
const query = { ...event, ignored: 'private' };
const credential = 'x-speechmatics-token';
const headers = { [credential]: secret };
const invalidQuery = { ...query, id: ['duplicate', 'duplicate'] };
const invalidBody = '';
it('accepts only status notifications and never forwards credentials to input URLs', async () => {
	const req = { headers, rawBody: raw, query, url: '' };
	expect(
		webhookContract.eventName({
			...req,
			query: { ...query, status: 'rejected' },
		}),
	).toBe('jobs.rejected');
	expect(
		webhookContract.eventName({
			...req,
			query: { ...query, status: 'running' },
		}),
	).toBeNull();
	expect(
		webhookContract.eventName({ ...req, rawBody: '{"transcript":"private"}' }),
	).toBeNull();
	const client = createCorsair({
		plugins: [speechmatics({ key: 'batch-key' })],
	});
	const input = {
		url: 'https://media.invalid/audio.wav',
		transcription_config: { language: 'en' },
		notification_config: [{ url: 'https://third-party.invalid' }],
	};
	await expect(client.speechmatics.api.jobs.submit(input)).rejects.toThrow();
});

import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { speechmatics } from './index';
import { webhookContract } from './webhooks';

// Load the same SDK source as the package's Jest mappings, including this PR's provider registration.
const { processWebhook } =
	require('../corsair/webhooks') as typeof import('corsair');
it('dispatches only the authenticated account and exposes minimal data', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'speechmatics');
		const after = jest.fn();
		const client = createCorsair({
			plugins: [
				speechmatics({
					key: 'fallback',
					webhookHooks: { jobs: { done: { after } } },
				}),
			],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		const account = client.speechmatics;
		const deliver = () => processWebhook(client, headers, raw, query);
		await account.keys.issue_new_dek();
		expect((await deliver()).response?.success).toBe(false);
		await account.keys.set_webhook_secret('unrelated-account');
		expect((await deliver()).response?.success).toBe(false);
		await account.keys.set_webhook_secret(secret);
		await expect(
			account.api.jobs.list({ limit: 5, include_deleted: false }),
		).rejects.toBeInstanceOf(AuthMissingError);
		const handler = account.webhooks.jobs.done.handler;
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
		).toBe('jobs.done');
		expect(
			webhookContract.verify({ headers, rawBody: raw, query, url: '' }, secret),
		).toBe(true);
		expect(await deliver()).toMatchObject({
			plugin: 'speechmatics',
			action: 'jobs.done',
			response: { success: true },
		});
		expect(after.mock.calls[0]?.[1].data).toEqual(event);
		await account.keys.set_webhook_secret('unrelated-account');
		expect((await deliver()).response?.success).toBe(false);
		expect(
			await processWebhook(client, {}, raw, query, {
				plugin: 'speechmatics',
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
		await createIntegrationAndAccount(db, 'speechmatics', 'studio');
		const row = await db
			.selectFrom('corsair_accounts')
			.selectAll()
			.executeTakeFirstOrThrow();
		await db
			.insertInto('corsair_accounts')
			.values({ ...row, id: 'second-account' })
			.execute();
		const client = createCorsair({
			plugins: [speechmatics()],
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
				accounts: { speechmatics: accountId },
			}).speechmatics;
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
