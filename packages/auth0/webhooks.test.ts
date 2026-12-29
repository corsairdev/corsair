import type { Auth0Context } from './index';
import {
	auth0WebhookSchemas,
	auth0Webhooks,
	matchAuth0TenantWebhook,
	matchAuth0Webhook,
} from './webhooks';

const ctx = { key: 'fixture-token' } as Auth0Context;
const headers = { Authorization: 'Bearer fixture-token' };
const cloudEvent = {
	specversion: '1.0',
	source: 'urn:auth0:customer-support.us.auth0.com',
	id: 'evt_0000000000000000000000',
	time: '2026-01-01T00:00:00Z',
	data: { object: { id: 'auth0|507f1f77bcf86cd799439020' } },
};

const eventFixtures = Object.entries(auth0WebhookSchemas).flatMap(
	([path, schemas]) => {
		if (path === 'logs.received') return [];
		const [group, action] = path.split('.') as [
			keyof typeof auth0Webhooks,
			string,
		];
		const handlers = auth0Webhooks[group];
		const handler = handlers[
			action as keyof typeof handlers
		] as typeof auth0Webhooks.user.created;
		const { type } = (
			schemas.payload as (typeof auth0WebhookSchemas)['user.created']['payload']
		).shape;
		return [{ path, handler, payload: { ...cloudEvent, type: type.value } }];
	},
);

it.each(eventFixtures)(
	'authenticates and parses $path',
	async ({ handler, payload }) => {
		expect(matchAuth0Webhook({ headers, body: JSON.stringify(payload) })).toBe(
			true,
		);
		expect(handler.match({ headers, body: payload })).toBe(true);
		await expect(handler.handler(ctx, { payload, headers })).resolves.toEqual({
			success: true,
			data: payload,
		});
		await expect(
			handler.handler({} as Auth0Context, {
				payload,
				headers: {},
				hubVerified: true,
			}),
		).resolves.toEqual({ success: true, data: payload });
		await expect(
			handler.handler(ctx, {
				payload,
				headers: { Authorization: 'Bearer wrong' },
			}),
		).resolves.toMatchObject({ statusCode: 401 });
		await expect(
			handler.handler(ctx, { payload: { ...payload, data: null }, headers }),
		).resolves.toMatchObject({ statusCode: 400 });
	},
);

const log = {
	log_id: '90020260101120000000000000000000000000000000000000001',
	data: {
		date: '2026-01-01T00:00:00Z',
		type: 's',
		description: 'Success Login',
	},
};
it('uses the CloudEvents stream ID for routing and leaves log routing to the delivery URL', () => {
	expect(
		matchAuth0TenantWebhook({
			headers,
			body: {
				...cloudEvent,
				type: 'group.created',
				a0stream: 'est_0000000000000000000000',
			},
		}),
	).toEqual({
		linkType: 'event_stream_id',
		externalId: 'est_0000000000000000000000',
	});
	expect(matchAuth0TenantWebhook({ headers, body: [log] })).toBeNull();
});
it.each([log, [log], JSON.stringify(log), JSON.stringify([log, log])])(
	'accepts the documented log formats with bearer authentication',
	async (payload) => {
		const hook = auth0Webhooks.logs.received;
		expect(hook.match({ headers, body: payload })).toBe(true);
		await expect(
			hook.handler(ctx, { payload, headers }),
		).resolves.toMatchObject({
			success: true,
			data:
				typeof payload === 'string' && payload.startsWith('[')
					? [log, log]
					: [log],
		});
		const verified = await hook.handler({} as Auth0Context, {
			payload,
			headers: {},
			hubVerified: true,
		});
		expect(verified).toMatchObject({ success: true });
		expect(verified.statusCode ?? 200).toBe(200);
		await expect(
			hook.handler(ctx, { payload, headers: {} }),
		).resolves.toMatchObject({ statusCode: 401 });
	},
);
