import { createHmac, randomBytes } from 'node:crypto';

const key = randomBytes(32);
const secret = 'whsec_' + key.toString('base64');
const event = {
	type: 'call_ended',
	data: {
		id: 'ac_Mz3kQ8vN2pLwR7tYbX4cHd',
		agent_id: 'agent_Fo7pKNBUwLZxrTd6jvhpaE',
		status: 'completed',
	},
};
const raw = JSON.stringify(
	{
		...event,
		data: {
			...event.data,
			transcript: [{ text: 'private' }],
			analysis: { summary: 'private' },
		},
	},
	null,
	2,
);
const query = {};
const credential = 'webhook-signature';
function signed(seconds = 0) {
	const stamp = String(Math.floor(Date.now() / 1000) + seconds);
	const id = 'msg_98UfdS4R';
	const sign = (body: string) =>
		'v1,' +
		createHmac('sha256', key)
			.update(id + '.' + stamp + '.' + body)
			.digest('base64');
	return {
		'webhook-id': id,
		'webhook-timestamp': stamp,
		[credential]: sign('previous') + ' ' + sign(raw),
	};
}
const headers = signed();
const invalidQuery = {};
const invalidBody = '{}';
it('verifies the message ID and the five minute window', () => {
	const req = { headers, rawBody: raw, query, url: '' };
	for (const offset of [-301, 301])
		expect(
			webhookContract.verify({ ...req, headers: signed(offset) }, secret),
		).toBe(false);
	expect(
		webhookContract.verify(
			{ ...req, headers: { ...headers, 'webhook-id': 'msg_other' } },
			secret,
		),
	).toBe(false);
	expect(
		webhookContract.verify(
			{ ...req, headers: { 'x-webhook-secret': secret } },
			secret,
		),
	).toBe(false);
});
it.each([
	['call_started', 'started'],
	['call_turn', 'turn'],
	['call_failed', 'failed'],
	['call_completed', 'completed'],
	['post_call_analysis', 'analysis'],
])('filters legacy %s', async (type, action) => {
	const data = {
		type,
		call_id: event.data.id,
		agent_id: event.data.agent_id,
		webhook_id: 'agent_webhook_P3MgdLf1cpaucZJ7xWehCC',
		webhook_request_id: 'webhook_req_8h2NcVqbiCP3MgdLf1cpa',
	};
	const req = {
		rawBody: JSON.stringify({ ...data, body: 'private' }),
		headers: { 'x-webhook-secret': 'legacy-token' },
		query,
		url: '',
	};
	expect(webhookContract.eventName(req)).toBe('calls.' + action);
	expect(webhookContract.verify(req, 'legacy-token')).toBe(true);
	expect(webhookContract.verify(req, 'wrong')).toBe(false);
	expect(
		webhookContract.verify(
			{ ...req, headers: { 'x-webhook-secret': secret } },
			secret,
		),
	).toBe(false);
	const client = createCorsair({ plugins: [cartesia()] });
	const hook =
		client.cartesia.webhooks.calls[
			action as keyof typeof client.cartesia.webhooks.calls
		];
	expect(
		(await hook.handler({ ...req, payload: {}, hubVerified: true })).data,
	).toEqual(data);
});

import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { cartesia } from './index';
import { webhookContract } from './webhooks';

// Load the same SDK source as the package's Jest mappings, including this PR's provider registration.
const { processWebhook } =
	require('../corsair/webhooks') as typeof import('corsair');
it('dispatches only the authenticated account and exposes minimal data', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'cartesia');
		const after = jest.fn();
		const client = createCorsair({
			plugins: [
				cartesia({
					key: 'fallback',
					webhookHooks: { calls: { ended: { after } } },
				}),
			],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		const account = client.cartesia;
		const deliver = () => processWebhook(client, headers, raw, query);
		await account.keys.issue_new_dek();
		expect((await deliver()).response?.success).toBe(false);
		await account.keys.set_webhook_signature('unrelated-account');
		expect((await deliver()).response?.success).toBe(false);
		await account.keys.set_webhook_signature(secret);
		await expect(
			account.api.models.list({ capability: 'tts' }),
		).rejects.toBeInstanceOf(AuthMissingError);
		const handler = account.webhooks.calls.ended.handler;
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
		).toBe('calls.ended');
		expect(
			webhookContract.verify({ headers, rawBody: raw, query, url: '' }, secret),
		).toBe(true);
		expect(await deliver()).toMatchObject({
			plugin: 'cartesia',
			action: 'calls.ended',
			response: { success: true },
		});
		expect(after.mock.calls[0]?.[1].data).toEqual(event);
		await account.keys.set_webhook_signature('unrelated-account');
		expect((await deliver()).response?.success).toBe(false);
		expect(
			await processWebhook(client, {}, raw, query, {
				plugin: 'cartesia',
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
		await createIntegrationAndAccount(db, 'cartesia', 'studio');
		const row = await db
			.selectFrom('corsair_accounts')
			.selectAll()
			.executeTakeFirstOrThrow();
		await db
			.insertInto('corsair_accounts')
			.values({ ...row, id: 'second-account' })
			.execute();
		const client = createCorsair({
			plugins: [cartesia()],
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
				accounts: { cartesia: accountId },
			}).cartesia;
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
it('dispatches a legacy account without accepting duplicate credentials', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'cartesia');
		const after = jest.fn();
		const client = createCorsair({
			plugins: [cartesia({ webhookHooks: { calls: { started: { after } } } })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		const account = client.cartesia;
		await account.keys.issue_new_dek();
		await account.keys.set_webhook_signature('legacy-token');
		const payload = {
			type: 'call_started',
			call_id: event.data.id,
			agent_id: event.data.agent_id,
			webhook_id: 'agent_webhook_P3MgdLf1cpaucZJ7xWehCC',
			webhook_request_id: 'webhook_req_8h2NcVqbiCP3MgdLf1cpa',
		};
		const rawBody = JSON.stringify(payload);
		const result = await processWebhook(
			client,
			{ 'x-webhook-secret': 'legacy-token' },
			rawBody,
		);
		expect(result).toMatchObject({
			action: 'calls.started',
			response: {
				success: true,
			},
		});
		expect(after.mock.calls[0]?.[1].data).toEqual(payload);
		for (const token of [
			'wrong',
			'legacy-token,legacy-token',
			['legacy-token', 'legacy-token'],
		]) {
			expect(
				(
					await account.webhooks.calls.started.handler({
						payload,
						rawBody,
						headers: { 'x-webhook-secret': token },
					})
				).success,
			).toBe(false);
		}
	} finally {
		cleanup();
	}
});
