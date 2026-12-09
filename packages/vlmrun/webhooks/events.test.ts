import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { vlmrun } from '../index';

const secret = 'vlmrun-signing-test';
const completions = [
	{
		id: 'pred_abc123',
		status: 'completed',
		domain: 'document.invoice',
		response: { invoice_number: 'INV-1042' },
		error: null,
	},
	{
		id: 'pred_abc124',
		status: 'failed',
		domain: 'document.invoice',
		response: null,
		error: 'The uploaded document could not be read.',
	},
] as const;

it.each(completions)(
	'verifies a $status prediction and rejects a modified body',
	async (event) => {
		const instance = createCorsair({
			plugins: [vlmrun({ webhookSecret: secret })],
		});
		const body = JSON.stringify(event);
		const signature = createHmac('sha256', secret).update(body).digest('hex');
		const headers = { 'X-VLMRun-Signature': `sha256=${signature}` };
		expect(await processWebhook(instance, headers, body)).toMatchObject({
			action: event.status,
			response: { success: true },
		});
		expect(await processWebhook(instance, headers, body + '\n')).toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		expect(
			await processWebhook(
				createCorsair({ plugins: [vlmrun()] }),
				{},
				body,
				undefined,
				{ plugin: 'vlmrun', hubVerified: true },
			),
		).toMatchObject({ action: event.status, response: { success: true } });
	},
);

it('uses the named tenant signing secret instead of the default option', async () => {
	const plugin = vlmrun({ webhookSecret: secret });
	const resolve = plugin.keyBuilder as unknown as (
		context: unknown,
		source: 'webhook',
	) => Promise<string>;
	expect(
		await resolve(
			{
				tenantId: 'tenant-two',
				keys: { get_webhook_signature: async () => 'named-tenant-test-secret' },
			},
			'webhook',
		),
	).toBe('named-tenant-test-secret');
});
