import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import type { VlmRunKeyBuilderContext, VlmRunPluginOptions } from '../index';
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

it('resolves a different signing secret for each named tenant', async () => {
	const plugin = vlmrun<VlmRunPluginOptions>({ webhookSecret: secret });
	const instance = createCorsair({
		multiTenancy: true,
		plugins: [
			{
				...plugin,
				keyBuilder: (
					ctx: VlmRunKeyBuilderContext,
					source: 'endpoint' | 'webhook',
				) =>
					plugin.keyBuilder!(
						{
							...ctx,
							keys: {
								...ctx.keys!,
								get_webhook_signature: async () => `named-${ctx.tenantId}`,
							},
						},
						source,
					),
			},
		],
	});
	const body = JSON.stringify(completions[0]);
	const headers = (tenant: string) => ({
		'X-VLMRun-Signature': `sha256=${createHmac('sha256', `named-${tenant}`).update(body).digest('hex')}`,
	});
	expect(
		await processWebhook(instance, headers('a'), body, { tenantId: 'a' }),
	).toMatchObject({
		response: { success: true },
	});
	expect(
		await processWebhook(instance, headers('b'), body, { tenantId: 'b' }),
	).toMatchObject({
		response: { success: true },
	});
	expect(
		await processWebhook(instance, headers('a'), body, { tenantId: 'b' }),
	).toMatchObject({
		response: { success: false, statusCode: 401 },
	});
});
