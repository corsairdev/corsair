import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import type {
	HtmlCssToImageKeyBuilderContext,
	HtmlCssToImagePluginOptions,
} from '../index';
import { htmlcsstoimage } from '../index';
import { eventDefinitions } from './event-definitions';
import fixtures from './event-examples.json';

const keyFor = (tenant: string) => Buffer.from(`mock-hcti-signing-${tenant}`);
const secretFor = (tenant: string) =>
	`whsec_${keyFor(tenant).toString('base64')}`;

function envelope(type: keyof typeof fixtures) {
	return {
		event_id: 'example_event_id',
		type,
		schema_version: 1,
		occurred_at: '2026-10-29T14:00:00Z',
		source: {
			channel: 'api',
			api_id: 'your-api-id',
			user_agent: 'Image Café/1.0',
		},
		data: fixtures[type].data,
	};
}

function headers(
	tenant: string,
	body: string,
	timestamp = Math.floor(Date.now() / 1000),
) {
	const id = 'example_delivery_id';
	const mac = createHmac('sha256', keyFor(tenant))
		.update(`${id}.${timestamp}.`)
		.update(body)
		.digest('base64');
	return {
		'webhook-id': id,
		'webhook-timestamp': String(timestamp),
		'webhook-signature': `v0,unknown v1,${mac}`,
	};
}

it.each(Object.entries(eventDefinitions))(
	'accepts the published %s event payload',
	(name, event) => {
		const instance = htmlcsstoimage();
		expect(
			instance.webhooks?.[name as keyof NonNullable<typeof instance.webhooks>],
		).toBeDefined();
		expect(event.schema.safeParse(envelope(event.type)).success).toBe(true);
	},
);

it('accepts the exact signed bytes and rejects a changed or stale delivery before hooks', async () => {
	const before = jest.fn(async (ctx, args) => ({ ctx, args, continue: true }));
	const instance = createCorsair({
		plugins: [
			htmlcsstoimage({
				webhookSecret: secretFor('default'),
				webhookHooks: { imageStored: { before } },
			}),
		],
	});
	const body = JSON.stringify(envelope('image_stored'), null, 2);
	const signed = headers('default', body);
	expect(await processWebhook(instance, signed, body)).toMatchObject({
		action: 'imageStored',
		response: { success: true },
	});
	expect(await processWebhook(instance, signed, body + '\n')).toMatchObject({
		response: { success: false, statusCode: 401 },
	});
	const stale = headers('default', body, Math.floor(Date.now() / 1000) - 301);
	expect(await processWebhook(instance, stale, body)).toMatchObject({
		response: { success: false, statusCode: 401 },
	});
	expect(before).toHaveBeenCalledTimes(1);
});

it('verifies each tenant’s secret through processWebhook', async () => {
	const plugin = htmlcsstoimage<HtmlCssToImagePluginOptions>({
		webhookSecret: secretFor('default'),
	});
	const instance = createCorsair({
		multiTenancy: true,
		plugins: [
			{
				...plugin,
				keyBuilder: (
					ctx: HtmlCssToImageKeyBuilderContext,
					source: 'endpoint' | 'webhook',
				) =>
					plugin.keyBuilder!(
						{
							...ctx,
							keys: {
								...ctx.keys!,
								get_webhook_signature: async () => secretFor(ctx.tenantId),
							},
						},
						source,
					),
			},
		],
	});
	const body = JSON.stringify(envelope('recording_stored'));
	for (const tenant of ['a', 'b']) {
		expect(
			await processWebhook(instance, headers(tenant, body), body, {
				tenantId: tenant,
			}),
		).toMatchObject({
			action: 'recordingStored',
			response: { success: true },
		});
	}
	expect(
		await processWebhook(instance, headers('a', body), body, { tenantId: 'b' }),
	).toMatchObject({
		response: { success: false, statusCode: 401 },
	});
});

it('accepts a signed default-storage image with null location details', async () => {
	const instance = createCorsair({
		plugins: [htmlcsstoimage({ webhookSecret: secretFor('default') })],
	});
	const event = envelope('image_stored');
	const body = JSON.stringify({
		...event,
		data: { ...event.data, location: 'hcti_storage', location_details: null },
	});
	expect(
		await processWebhook(instance, headers('default', body), body),
	).toMatchObject({
		action: 'imageStored',
		body: { data: { location: 'hcti_storage', location_details: null } },
		response: { success: true },
	});
});

it('masks Open Graph header values for two signing secrets on the same tenant', async () => {
	const after = jest.fn();
	const client = createCorsair({
		plugins: [
			htmlcsstoimage({
				webhookSecret: `${secretFor('first')} ${secretFor('second')}`,
				webhookHooks: {
					ogConfigCreated: { after },
					ogConfigUpdated: { after },
				},
			}),
		],
	});
	const entity = { type: 'og_config', id: 'example_og_config_id' };
	const created = JSON.stringify({
		...envelope('og_config_created'),
		data: {
			entity,
			properties: {
				name: 'Landing pages',
				headers: { 'X-Site-Token': 'mock-created-token' },
			},
		},
	});
	const updated = JSON.stringify({
		...envelope('og_config_updated'),
		data: {
			entity,
			changes: {
				'headers.X-Site-Token': {
					kind: 'value',
					previous_value: 'mock-old-token',
					new_value: 'mock-updated-token',
				},
			},
		},
	});
	const signed = await processWebhook(
		client,
		headers('first', created),
		created,
	);
	expect(signed?.response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		success: true,
		data: { data: { properties: { name: 'Landing pages' } } },
	});
	const retry = await processWebhook(
		client,
		headers('second', updated),
		updated,
	);
	expect(retry?.response).toMatchObject({ success: true });
	expect(after.mock.calls[1]?.[1]).toMatchObject({
		success: true,
		data: { data: { changes: {} } },
	});
	const hub = await processWebhook(client, {}, updated, undefined, {
		plugin: 'htmlcsstoimage',
		hubVerified: true,
	});
	expect(hub?.response).toMatchObject({ success: true });
	expect(after.mock.calls[2]?.[1]).toMatchObject({
		success: true,
		data: { data: { changes: {} } },
	});
	expect(JSON.stringify(after.mock.calls.map((call) => call[1]))).not.toMatch(
		/mock-(created|old|updated)-token/,
	);
});
