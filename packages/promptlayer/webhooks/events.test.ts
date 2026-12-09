import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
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
