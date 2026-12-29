import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { piapi } from './index';

const task = {
	task_id: '58cb41b7-556d-46c0-b82e-1e116aa1a31a',
	model: 'luma',
	task_type: 'video_generation',
	status: 'completed',
};
const body = {
	timestamp: Math.floor(Date.now() / 1000),
	data: { ...task, config: { webhook_config: { secret: 'mock-harbor' } } },
};

it('routes by a non-secret account ID and checks the matching tenant header', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'piapi', 'harbor');
		const after = jest.fn();
		const corsair = createCorsair({
			plugins: [piapi({ webhookHooks: { tasks: { completed: { after } } } })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		for (const tenant of ['harbor', 'ridge']) {
			const k = corsair.withTenant(tenant).piapi.keys;
			await k.issue_new_dek();
			await k.set_webhook_account_id(tenant);
			await k.set_webhook_signature(`mock-${tenant}`);
		}
		const headers = { 'x-webhook-secret': 'mock-harbor' };
		await expect(
			processWebhook(corsair, headers, body, { account: 'harbor' }),
		).resolves.toMatchObject({
			action: 'tasks.completed',
			response: { success: true },
		});
		await expect(
			processWebhook(corsair, headers, body, { account: 'ridge' }),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		const delivered = after.mock.calls[0]?.[1];
		expect(delivered).toMatchObject({ data: { data: task } });
		expect(delivered).not.toHaveProperty('data.data.config.webhook_config');
	} finally {
		db.cleanup();
	}
});
it('matches each supported state on a Hub-verified retry with its secret header stripped', async () => {
	const corsair = createCorsair({ plugins: [piapi()] });
	for (const status of ['pending', 'processing', 'completed', 'failed']) {
		const result = await processWebhook(
			corsair,
			{},
			{ ...body, data: { ...task, status } },
			undefined,
			{ plugin: 'piapi', hubVerified: true },
		);
		expect(result).toMatchObject({
			action: `tasks.${status}`,
			response: { success: true },
		});
	}
});
