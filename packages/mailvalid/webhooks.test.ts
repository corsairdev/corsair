import { createHmac, randomBytes } from 'node:crypto';

const secret = randomBytes(32).toString('hex');
const credential = 'x-mailvalid-signature';
const sign = (body: string) =>
	createHmac('sha256', secret).update(body).digest('hex');
const event = {
	event: 'job.completed',
	timestamp: '2026-10-15T07:21:42.501Z',
	data: {
		job_id: '03fb2d9c-39c7-4ac0-9081-8778faf5c05c',
		status: 'completed',
		credits_used: 3,
		processed_emails: 3,
		total_emails: 3,
		valid_count: 1,
		invalid_count: 2,
	},
};
const raw = JSON.stringify(
	{
		...event,
		data: {
			...event.data,
			error_message: 'private',
			results_summary: { results_url: 'https://example.org/private' },
		},
	},
	null,
	2,
);
const headers = { [credential]: sign(raw) };
const query = {};
const invalidQuery = {};
const invalidBody = '{}';
it.each(['completed', 'failed', 'cancelled'] as const)(
	'uses the signed job.%s event and drops private fields',
	async (status) => {
		const payload = {
			...event,
			event: 'job.' + status,
			data: { ...event.data, status },
		};
		const rawBody = JSON.stringify({
			...payload,
			data: { ...payload.data, error_message: 'private' },
		});
		const request = {
			headers: {
				'X-Mailvalid-Signature': sign(rawBody),
				'X-MailValid-Event': 'untrusted',
			},
			rawBody,
			query,
			url: '',
		};
		expect(webhookContract.eventName(request)).toBe('jobs.' + status);
		expect(webhookContract.verify(request, secret)).toBe(true);
		const account = createCorsair({ plugins: [mailvalid()] }).mailvalid;
		const result = await account.webhooks.jobs[status].handler({
			...request,
			payload: {},
			hubVerified: true,
		});
		expect(result.data).toEqual(payload);
	},
);
it('rejects inconsistent events and duplicate signature headers', () => {
	const rawBody = JSON.stringify({ ...event, event: 'job.failed' });
	expect(
		webhookContract.verify(
			{ headers: { [credential]: sign(rawBody) }, rawBody, query, url: '' },
			secret,
		),
	).toBe(false);
	expect(
		webhookContract.verify(
			{
				headers: { ...headers, 'X-MailValid-Signature': headers[credential] },
				rawBody: raw,
				query,
				url: '',
			},
			secret,
		),
	).toBe(false);
});
it('does not use the signing key of a different tenant', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		const client = createCorsair({
			plugins: [mailvalid()],
			database: db,
			kek: randomBytes(32).toString('base64'),
			multiTenancy: true,
		});
		await createIntegrationAndAccount(db, 'mailvalid', 'first');
		const row = await db
			.selectFrom('corsair_accounts')
			.selectAll()
			.executeTakeFirstOrThrow();
		await db
			.insertInto('corsair_accounts')
			.values({ ...row, id: 'different-tenant', tenant_id: 'other' })
			.execute();
		for (const tenant of ['first', 'other']) {
			const account = client.withTenant(tenant).mailvalid;
			await account.keys.issue_new_dek();
			await account.keys.set_webhook_signature(
				tenant === 'first' ? secret : randomBytes(32).toString('hex'),
			);
		}
		for (const tenantId of ['first', 'other']) {
			const result = await processWebhook(client, headers, raw, { tenantId });
			expect(result.response?.success).toBe(tenantId === 'first');
		}
	} finally {
		cleanup();
	}
});

import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mailvalid } from './index';
import { webhookContract } from './webhooks';

// Load the same SDK source as the package's Jest mappings, including this PR's provider registration.
const { processWebhook } =
	require('../corsair/webhooks') as typeof import('corsair');
it('dispatches only the authenticated account and exposes minimal data', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'mailvalid');
		const after = jest.fn();
		const client = createCorsair({
			plugins: [
				mailvalid({
					key: 'fallback',
					webhookHooks: { jobs: { completed: { after } } },
				}),
			],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		const account = client.mailvalid;
		const deliver = () => processWebhook(client, headers, raw, query);
		await account.keys.issue_new_dek();
		expect((await deliver()).response?.success).toBe(false);
		await account.keys.set_webhook_signature('unrelated-account');
		expect((await deliver()).response?.success).toBe(false);
		await account.keys.set_webhook_signature(secret);
		await expect(account.api.account.credits({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		const handler = account.webhooks.jobs.completed.handler;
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
		).toBe('jobs.completed');
		expect(
			webhookContract.verify({ headers, rawBody: raw, query, url: '' }, secret),
		).toBe(true);
		expect(await deliver()).toMatchObject({
			plugin: 'mailvalid',
			action: 'jobs.completed',
			response: { success: true },
		});
		expect(after.mock.calls[0]?.[1].data).toEqual(event);
		await account.keys.set_webhook_signature('unrelated-account');
		expect((await deliver()).response?.success).toBe(false);
		expect(
			await processWebhook(client, {}, raw, query, {
				plugin: 'mailvalid',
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
		await createIntegrationAndAccount(db, 'mailvalid', 'studio');
		const row = await db
			.selectFrom('corsair_accounts')
			.selectAll()
			.executeTakeFirstOrThrow();
		await db
			.insertInto('corsair_accounts')
			.values({ ...row, id: 'second-account' })
			.execute();
		const client = createCorsair({
			plugins: [mailvalid()],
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
				accounts: { mailvalid: accountId },
			}).mailvalid;
			await account.keys.issue_new_dek();
			await account.keys.set_webhook_signature(value);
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
