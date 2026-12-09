import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import type {
	PromptLayerKeyBuilderContext,
	PromptLayerPluginOptions,
} from '../index';
import { promptlayer } from '../index';
import fixtures from './events-fixture.json';
import { matchPromptLayerTenant } from './index';

const cases = fixtures as [string, Record<string, unknown>, string][];
const secret = 'promptlayer-webhook-test';

it.each(cases)(
	'verifies the documented %s payload',
	async (event, payload, signature) => {
		const instance = createCorsair({
			plugins: [promptlayer({ webhookSecret: secret })],
		});
		const headers = { 'X-PromptLayer-Signature': signature };
		expect(
			await processWebhook(instance, headers, JSON.stringify(payload)),
		).toMatchObject({
			plugin: 'promptlayer',
			action: event,
			response: { success: true },
		});
		expect(
			await processWebhook(instance, headers, { ...payload, user_id: 789 }),
		).toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		expect(
			await processWebhook(
				createCorsair({ plugins: [promptlayer()] }),
				{},
				JSON.stringify(payload),
				undefined,
				{ plugin: 'promptlayer', hubVerified: true },
			),
		).toMatchObject({
			plugin: 'promptlayer',
			action: event,
			response: { success: true },
		});
	},
);

it('routes different workspaces by their own account ids', () => {
	const [, body] = cases[0]!;
	expect(matchPromptLayerTenant({ body, headers: {} })).toEqual({
		linkType: 'workspace_id',
		externalId: '123',
	});
	expect(
		matchPromptLayerTenant({
			body: { ...body, workspace_id: 456 },
			headers: {},
		}),
	).toEqual({
		linkType: 'workspace_id',
		externalId: '456',
	});
});

it('verifies Python-signed non-ASCII text with each tenant’s stored key', async () => {
	const plugin = promptlayer<PromptLayerPluginOptions>({
		webhookSecret: secret,
	});
	const corsair = createCorsair({
		multiTenancy: true,
		plugins: [
			{
				...plugin,
				keyBuilder: (
					ctx: PromptLayerKeyBuilderContext,
					source: 'endpoint' | 'webhook',
				) =>
					plugin.keyBuilder!(
						{
							...ctx,
							keys: {
								...ctx.keys!,
								get_webhook_signature: async () => `workspace-${ctx.tenantId}`,
							},
						},
						source,
					),
			},
		],
	});
	const [, payload] = cases[0]!;
	const body = JSON.stringify({
		...payload,
		details: {
			...(payload.details as object),
			prompt_template_name: 'Résumé café',
		},
	});
	// Independently computed with Python json.dumps(payload, sort_keys=True).
	const a = {
		'x-promptlayer-signature':
			'1ebb7c9600daccc9870e9768557cdcacefdb39724f8930c2be9ba2524307d1ff',
	};
	const b = {
		'x-promptlayer-signature':
			'3e50d64c2776bac098b4d95b719a9950a9e8396e46839db842311b212ffdba11',
	};
	expect(
		await processWebhook(corsair, a, body, { tenantId: 'a' }),
	).toMatchObject({
		response: { success: true },
	});
	expect(
		await processWebhook(corsair, b, body, { tenantId: 'b' }),
	).toMatchObject({
		response: { success: true },
	});
	expect(
		await processWebhook(corsair, a, body, { tenantId: 'b' }),
	).toMatchObject({
		response: { success: false, statusCode: 401 },
	});
});
