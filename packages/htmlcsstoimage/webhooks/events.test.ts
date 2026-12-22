import { createHmac } from 'node:crypto';
import { processWebhook, setupCorsair } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createTestDatabase } from 'corsair/tests';
import { htmlcsstoimage } from '../index';
import { eventDefinitions } from './event-definitions';
import fixtures from './event-examples.json';
import { verifyHtmlCssToImageSignature } from './index';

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

it('routes signed deliveries to two accounts using their stored keys', async () => {
	const database = createTestDatabase();
	try {
		const instance = createCorsair({
			plugins: [htmlcsstoimage()],
			database: database.db,
			kek: 'webhook-integration-test-kek-with-32-bytes',
			multiTenancy: true,
		});
		for (const tenant of ['a', 'b']) {
			await setupCorsair(instance, { tenantId: tenant, silent: true });
			const keys = instance.withTenant(tenant).htmlcsstoimage.keys;
			await keys.set_webhook_route_id(`route-${tenant}`);
			await keys.set_webhook_signature(secretFor(tenant));
		}

		const body = JSON.stringify(envelope('recording_stored'));
		const deliver = (route: string, tenant: string) =>
			processWebhook(instance, headers(tenant, body), body, {
				corsair_webhook_id: `route-${route}`,
			});
		for (const delivery of [() => deliver('a', 'a'), () => deliver('b', 'b')]) {
			expect(await delivery()).toMatchObject({
				plugin: 'htmlcsstoimage',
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

// Symmetric signing fixture from the Standard Webhooks JavaScript test suite.
it('verifies the published Standard Webhooks signature', () => {
	const timestamp = '1614265330';
	const now = jest.spyOn(Date, 'now').mockReturnValue(Number(timestamp) * 1000);
	try {
		expect(
			verifyHtmlCssToImageSignature(
				{
					headers: {
						'webhook-id': 'msg_p5jXN8AQM9LWM0D4loKWxJek',
						'webhook-timestamp': timestamp,
						'webhook-signature':
							'v1,g0hM9SsE+OTPJTGt/tmIKtSyZlE3uFJELVlNIOLJ1OE=',
					},
					rawBody: '{"test": 2432232314}',
				},
				'whsec_MfKQ9r8GKYqrTwjUPD8ILPZIo2LaLaSw',
			),
		).toBe(true);
	} finally {
		now.mockRestore();
	}
});
