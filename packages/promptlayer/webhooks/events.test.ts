import { processWebhook, setupCorsair } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createTestDatabase } from 'corsair/tests';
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

it('routes signed deliveries to two accounts using their stored keys', async () => {
	const database = createTestDatabase();
	try {
		const instance = createCorsair({
			plugins: [promptlayer()],
			database: database.db,
			kek: 'webhook-integration-test-kek-with-32-bytes',
			multiTenancy: true,
		});
		for (const tenant of ['a', 'b']) {
			await setupCorsair(instance, { tenantId: tenant, silent: true });
			const keys = instance.withTenant(tenant).promptlayer.keys;
			await keys.set_workspace_id(tenant === 'a' ? '123' : '456');
			await keys.set_webhook_signature(`workspace-${tenant}`);
		}

		const [, payload] = cases[0]!;
		const body = (workspace_id: number) =>
			JSON.stringify({
				...payload,
				workspace_id,
				details: {
					...(payload.details as object),
					prompt_template_name: 'Résumé café',
				},
			});
		// Independently computed with Python json.dumps(payload, sort_keys=True).
		const deliver = (workspace: number, signature: string) =>
			processWebhook(
				instance,
				{ 'x-promptlayer-signature': signature },
				body(workspace),
			);
		for (const delivery of [
			() =>
				deliver(
					123,
					'1ebb7c9600daccc9870e9768557cdcacefdb39724f8930c2be9ba2524307d1ff',
				),
			() =>
				deliver(
					456,
					'57a6a730c4b9784c831bf0dbc2bfc04395ecd7f3f362c565eee3e3afd77bb725',
				),
		]) {
			expect(await delivery()).toMatchObject({
				plugin: 'promptlayer',
				response: { success: true },
			});
		}
		expect(
			await deliver(
				456,
				'a9451210e18f3915606c1f4dbf2286c12b3fd785def48ac17dd0b9c1f354d703',
			),
		).toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	} finally {
		database.cleanup();
	}
});
