import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { everyinfra } from './index';

const data = {
	id: 'evt_0128',
	type: 'job.finished',
	created_at: '2026-07-26T09:14:22Z',
	data: {
		job_id: 'job_0128',
		request_id: 'req_0128',
		status: 'succeeded',
		result_count: 1,
	},
};
const raw = JSON.stringify(data);
function sign(
	body: string,
	secret: string,
	stamp = Math.floor(Date.now() / 1000),
) {
	return {
		'X-EveryInfra-Signature': `v1=${createHmac('sha256', secret)
			.update(stamp + '.' + body)
			.digest('hex')}`,
		'X-EveryInfra-Timestamp': String(stamp),
		'X-EveryInfra-Event-Id': data.id,
	};
}
it('resolves the right tenant and rejects the other tenant secret', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'everyinfra', 'harbor');
		const after = jest.fn();
		const corsair = createCorsair({
			plugins: [
				everyinfra({ webhookHooks: { jobs: { finished: { after } } } }),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		for (const tenant of ['harbor', 'ridge']) {
			const keys = corsair.withTenant(tenant).everyinfra.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_account_id(tenant);
			await keys.set_webhook_signature(`mock-${tenant}`);
		}
		await expect(
			processWebhook(corsair, sign(raw, 'mock-harbor'), raw, {
				account: 'harbor',
			}),
		).resolves.toMatchObject({
			action: 'jobs.finished',
			response: { success: true },
		});
		await expect(
			processWebhook(corsair, sign(raw, 'mock-harbor'), raw, {
				account: 'ridge',
			}),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		expect(after.mock.calls[0]?.[1]).toMatchObject({ data });
	} finally {
		db.cleanup();
	}
});
it('rejects a tampered body and a stale timestamp before a user hook runs', async () => {
	const before = jest.fn((ctx, args) => ({ ctx, args, continue: true }));
	const corsair = createCorsair({
		plugins: [
			everyinfra({
				webhookAccountId: 'harbor',
				webhookSecret: 'mock-harbor',
				webhookHooks: { jobs: { finished: { before } } },
			}),
		],
	});
	const query = { account: 'harbor' };
	await expect(
		processWebhook(corsair, sign(raw, 'mock-harbor'), raw + ' ', query),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
	await expect(
		processWebhook(
			corsair,
			sign(raw, 'mock-harbor', Math.floor(Date.now() / 1000) - 600),
			raw,
			query,
		),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
	expect(before).not.toHaveBeenCalled();
	await expect(
		processWebhook(corsair, sign(raw, 'mock-harbor'), raw, query),
	).resolves.toMatchObject({ response: { success: true } });
	expect(before).toHaveBeenCalledTimes(1);
});
it('routes a Hub retry of a balance alert or test event by body without signature headers', async () => {
	const corsair = createCorsair({ plugins: [everyinfra()] });
	for (const [type, action] of [
		['balance.low', 'balance.low'],
		['webhook.test', 'deliveries.tested'],
	]) {
		await expect(
			processWebhook(corsair, {}, { ...data, type }, undefined, {
				plugin: 'everyinfra',
				hubVerified: true,
			}),
		).resolves.toMatchObject({ action, response: { success: true } });
	}
});

it('preserves a permitted before-hook edit and verifies freshness at arrival', async () => {
	const start = Date.now();
	const time = jest.spyOn(Date, 'now').mockReturnValue(start);
	const after = jest.fn();
	const corsair = createCorsair({
		plugins: [
			everyinfra({
				webhookAccountId: 'harbor',
				webhookSecret: 'mock-harbor',
				webhookHooks: {
					jobs: {
						finished: {
							before: async (ctx, args) => {
								time.mockReturnValue(start + 5_000);
								return {
									ctx,
									args: {
										...args,
										payload: { ...data, id: 'mapped-job-event' },
									},
									continue: true,
								};
							},
							after,
						},
					},
				},
			}),
		],
	});
	const headers = sign(raw, 'mock-harbor', Math.floor(start / 1000) - 298);
	await expect(
		processWebhook(corsair, headers, raw, { account: 'harbor' }),
	).resolves.toMatchObject({
		response: { success: true },
	});
	expect(after).toHaveBeenCalledTimes(1);
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		data: { id: 'mapped-job-event' },
	});
});
