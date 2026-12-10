import { createHmac } from 'node:crypto';
import { processWebhook, setupCorsair } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createTestDatabase } from 'corsair/tests';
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

it('routes signed deliveries to two accounts using their stored keys', async () => {
	const database = createTestDatabase();
	try {
		const instance = createCorsair({
			plugins: [vlmrun()],
			database: database.db,
			kek: 'webhook-integration-test-kek-with-32-bytes',
			multiTenancy: true,
		});
		for (const tenant of ['a', 'b']) {
			await setupCorsair(instance, { tenantId: tenant, silent: true });
			const keys = instance.withTenant(tenant).vlmrun.keys;
			await keys.set_webhook_route_id(`route-${tenant}`);
			await keys.set_webhook_signature(`named-${tenant}`);
		}

		const body = JSON.stringify(completions[0]);
		const headers = (tenant: string) => ({
			'X-VLMRun-Signature': `sha256=${createHmac('sha256', `named-${tenant}`).update(body).digest('hex')}`,
		});
		const deliver = (route: string, tenant: string) =>
			processWebhook(instance, headers(tenant), body, {
				corsair_webhook_id: `route-${route}`,
			});
		for (const delivery of [() => deliver('a', 'a'), () => deliver('b', 'b')]) {
			expect(await delivery()).toMatchObject({
				plugin: 'vlmrun',
				response: { success: true },
			});
		}
		expect(await deliver('b', 'a')).toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	} finally {
		database.cleanup();
	}
});
