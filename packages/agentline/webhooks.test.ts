import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { agentline } from './index';

const event = {
	event_id: 'evt_abc123',
	agent_id: 'agt_abc123',
	event_type: 'call.utterance',
	payload: {
		call_id: 'call_abc123',
		turn_id: 'turn_abc123',
		transcript: [{ role: 'human', text: 'Call me at 212-555-0100' }],
		caller: 'person@example.com',
		text: 'synthetic customer text',
	},
	created_at: '2026-07-26T09:14:22Z',
};
const raw = JSON.stringify(event);
function sign(body: string, secret: string, header = 'X-Webhook-Signature') {
	return { [header]: createHmac('sha256', secret).update(body).digest('hex') };
}

it('verifies the raw body and resolves tenants without using their secret as an identifier', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'agentline', 'harbor');
		const after = jest.fn();
		const corsair = createCorsair({
			plugins: [
				agentline({ webhookHooks: { calls: { utterance: { after } } } }),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		for (const tenant of ['harbor', 'ridge']) {
			const keys = corsair.withTenant(tenant).agentline.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_account_id(tenant);
			await keys.set_webhook_agents(
				JSON.stringify({
					agt_abc123: {
						secret: `mock-${tenant}`,
						signatureHeader: 'X-Customer-Signature',
					},
				}),
			);
		}
		const headers = sign(raw, 'mock-harbor', 'X-Customer-Signature');
		await expect(
			processWebhook(corsair, headers, raw, { account: 'harbor' }),
		).resolves.toMatchObject({
			action: 'calls.utterance',
			response: { success: true },
		});
		await expect(
			processWebhook(corsair, headers, raw, { account: 'ridge' }),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		await expect(
			processWebhook(corsair, headers, raw + ' ', { account: 'harbor' }),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		expect(after.mock.calls[0]?.[1]?.data).toEqual({
			...event,
			payload: {
				call_id: event.payload.call_id,
				turn_id: event.payload.turn_id,
			},
		});
		expect(after).toHaveBeenCalledTimes(1);
	} finally {
		db.cleanup();
	}
});

it('accepts a verified Hub replay and routes each documented delivery type by payload', async () => {
	const corsair = createCorsair({ plugins: [agentline()] });
	const cases = [
		['call.received', 'calls.received'],
		['call.utterance', 'calls.utterance'],
		['call.completed', 'calls.completed'],
		['call.owner_task', 'calls.ownerTask'],
		['call.failed', 'calls.failed'],
		['call.busy', 'calls.busy'],
		['call.no-answer', 'calls.noAnswer'],
		['call.canceled', 'calls.canceled'],
		['sms.received', 'messages.received'],
		['webhook.test', 'deliveries.tested'],
	];
	for (const [event_type, action] of cases) {
		await expect(
			processWebhook(
				corsair,
				{},
				{ ...event, event_type, payload: {} },
				undefined,
				{ plugin: 'agentline', hubVerified: true },
			),
		).resolves.toMatchObject({ action, response: { success: true } });
	}
});
