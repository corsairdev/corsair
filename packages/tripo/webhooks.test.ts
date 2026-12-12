import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { tripo } from './index';

const data = {
	id: 'mock-tripo-event',
	type: 'task.completed',
	created_at: '2026-12-12T09:14:22Z',
	data: {
		task_id: 'mock-tripo-task',
		type: 'text_to_model',
		status: 'success',
		output: { model_url: 'https://example.com/model.glb?token=short-lived' },
	},
};
const raw = JSON.stringify(data);
function sign(
	body: string,
	secret: string,
	endpoint = 'endpoint.harbor',
	stamp = Math.floor(Date.now() / 1_000),
) {
	return {
		'Tripo-Webhook-Signature': `t=${stamp},v1=${createHmac('sha256', secret).update(`${stamp}.${body}`).digest('hex')}`,
		'Tripo-Webhook-Id': endpoint,
		'Tripo-Webhook-Delivery': 'mock-tripo-delivery',
		'Tripo-Webhook-Event': data.type,
	};
}

it('routes the endpoint ID to its tenant and rejects signatures signed for another tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'tripo', 'harbor');
		const after = jest.fn();
		const corsair = createCorsair({
			plugins: [tripo({ webhookHooks: { tasks: { completed: { after } } } })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		for (const tenant of ['harbor', 'ridge']) {
			const keys = corsair.withTenant(tenant).tripo.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_endpoint_id(`endpoint.${tenant}`);
			await keys.set_webhook_signature(`mock-${tenant}`);
		}
		await expect(
			processWebhook(corsair, sign(raw, 'mock-harbor'), raw),
		).resolves.toMatchObject({
			action: 'tasks.completed',
			response: { success: true },
		});
		await expect(
			processWebhook(corsair, sign(raw, 'mock-harbor', 'endpoint.ridge'), raw),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		expect(after).toHaveBeenCalledTimes(1);
		expect(after.mock.calls[0]?.[1]).toMatchObject({
			data: { data: { task_id: 'mock-tripo-task' } },
		});
		expect(after.mock.calls[0]?.[1].data.data).not.toHaveProperty('output');
	} finally {
		db.cleanup();
	}
});

it('rejects tampered, stale and ambiguous signatures before the user hook', async () => {
	const before = jest.fn((ctx, args) => ({ ctx, args, continue: true }));
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'tripo');
		const corsair = createCorsair({
			database: db.db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			plugins: [
				tripo({
					webhookEndpointId: 'endpoint.harbor',
					webhookSecret: 'mock-harbor',
					webhookHooks: { tasks: { completed: { before } } },
				}),
			],
		});
		const headers = sign(raw, 'mock-harbor');
		await corsair.tripo.keys.issue_new_dek();
		await corsair.tripo.keys.set_webhook_endpoint_id('endpoint.harbor');
		await expect(processWebhook(corsair, headers, raw)).resolves.toMatchObject({
			response: { statusCode: 401 },
		});
		await corsair.tripo.keys.set_webhook_signature('mock-harbor');
		await expect(
			processWebhook(corsair, headers, `${raw} `),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		await expect(
			processWebhook(
				corsair,
				sign(
					raw,
					'mock-harbor',
					'endpoint.harbor',
					Math.floor(Date.now() / 1_000) - 600,
				),
				raw,
			),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		await expect(
			processWebhook(
				corsair,
				{
					...headers,
					'Tripo-Webhook-Signature': `${headers['Tripo-Webhook-Signature']},t=1`,
				},
				raw,
			),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		expect(before).not.toHaveBeenCalled();
		await expect(processWebhook(corsair, headers, raw)).resolves.toMatchObject({
			response: { success: true },
		});
		expect(before).toHaveBeenCalledTimes(1);
	} finally {
		db.cleanup();
	}
});

it('routes verified Hub deliveries for failure and low balance', async () => {
	const corsair = createCorsair({ plugins: [tripo()] });
	await expect(
		processWebhook(
			corsair,
			{},
			{
				...data,
				type: 'task.failed',
				data: { ...data.data, status: 'failed' },
			},
			undefined,
			{ plugin: 'tripo', hubVerified: true },
		),
	).resolves.toMatchObject({
		action: 'tasks.failed',
		response: { success: true },
	});
	await expect(
		processWebhook(
			corsair,
			{},
			{ ...data, type: 'balance.low', data: { balance: 5, threshold: 10 } },
			undefined,
			{ plugin: 'tripo', hubVerified: true },
		),
	).resolves.toMatchObject({
		action: 'balance.low',
		response: { success: true },
	});
});
