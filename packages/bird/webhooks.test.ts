import { createHmac } from 'node:crypto';
import type { BirdContext } from './index';
import { birdWebhooksNested, matchBirdTenant } from './webhooks';
import { birdEvents } from './webhooks/event-types';

const key = Buffer.alloc(32, 17);
const ctx = {
	key: `whsec_${key.toString('base64')}`,
	options: {},
} as BirdContext;
const workspace = 'ws_01krdgeqcxet5s7t44vh8rt9mg';
function delivery(
	body: Record<string, unknown>,
	time = Math.floor(Date.now() / 1000),
) {
	const rawBody = JSON.stringify(body);
	const id = 'msg_fixture';
	return {
		body,
		payload: body,
		rawBody,
		headers: {
			'webhook-id': id,
			'webhook-timestamp': String(time),
			'webhook-signature': `v1,${createHmac('sha256', key).update(`${id}.${time}.${rawBody}`).digest('base64')}`,
		},
	};
}

it.each(Object.entries(birdEvents) as [keyof typeof birdEvents, string][])(
	'verifies %s and preserves its envelope',
	async (name, type) => {
		const body = {
			type,
			timestamp: '2026-06-10T14:30:00Z',
			data: {
				email_id: 'em_01krdgeqcxet5s7t44vh8rt9mg',
				recipient_id: 'er_01krdgeqcxet5s7t44vh8rt9mg',
				workspace_id: workspace,
				recipient: 'user@example.com',
				recipient_role: 'to',
				tags: [{ name: 'category', value: 'welcome' }],
				metadata: { order_id: 'ord_123' },
				broadcast_id: null,
				brand_id: null,
			},
		};
		const request = delivery(body);
		const { recipient: _recipient, ...data } = body.data;
		const webhook = birdWebhooksNested.events[name];
		expect(webhook.match(request)).toBe(true);
		expect(matchBirdTenant(request)).toEqual({
			linkType: 'workspace_id',
			externalId: workspace,
		});
		await expect(webhook.handler(ctx, request)).resolves.toEqual({
			success: true,
			statusCode: 200,
			data: { ...body, data },
		});
		await expect(
			webhook.handler({ options: {} } as BirdContext, {
				...request,
				headers: {},
				rawBody: undefined,
				hubVerified: true,
			}),
		).resolves.toMatchObject({ success: true, statusCode: 200 });
		await expect(
			webhook.handler(ctx, { ...request, rawBody: '{}' }),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	},
);

it('acknowledges the documented signed synthetic probe without emitting a delivery', async () => {
	const request = delivery({ type: 'email.delivered', test: true });
	const probe = birdWebhooksNested.registration.probe;
	expect(probe.match(request)).toBe(true);
	expect(birdWebhooksNested.events.emailDelivered.match(request)).toBe(false);
	await expect(probe.handler(ctx, request)).resolves.toEqual({
		success: true,
		statusCode: 200,
	});
	const stale = delivery(request.body, Math.floor(Date.now() / 1000) - 301);
	await expect(probe.handler(ctx, stale)).resolves.toMatchObject({
		success: false,
		statusCode: 401,
	});
});

it('accepts the Hub-verified registration probe without a local key', async () => {
	const inbound = delivery({ type: 'email.delivered', test: true });
	const request = {
		...inbound,
		headers: {},
		rawBody: undefined,
		hubVerified: true,
	};
	await expect(
		birdWebhooksNested.registration.probe.handler(
			{ options: {} } as BirdContext,
			request,
		),
	).resolves.toEqual({ success: true, statusCode: 200 });
});

it('removes the phone number from a preference revocation event', async () => {
	const data = {
		workspace_id: workspace,
		contact_id: 'ct_01krdgeqcxet5s7t44vh8rt9mg',
	};
	const request = delivery({
		type: 'preference.revoked',
		data: { ...data, handle: '+15550001234' },
	});
	await expect(
		birdWebhooksNested.events.preferenceRevoked.handler(ctx, request),
	).resolves.toEqual({
		success: true,
		statusCode: 200,
		data: { type: 'preference.revoked', data },
	});
});

it('omits verification addresses and SMS numbers from signed events', async () => {
	const data = { workspace_id: workspace, message_id: 'msg_fixture' };
	const verify = delivery({
		type: 'verify.attempt.delivered',
		data: { ...data, address: 'user@example.com' },
	});
	const sms = delivery({
		type: 'sms.received',
		data: { ...data, from: '+14155550101', to: '24680' },
	});
	const result = await birdWebhooksNested.events.smsReceived.handler(ctx, sms);
	expect(result).toEqual({
		success: true,
		statusCode: 200,
		data: { type: 'sms.received', data },
	});
	expect(
		await birdWebhooksNested.events.verifyAttemptDelivered.handler(ctx, verify),
	).toEqual({
		success: true,
		statusCode: 200,
		data: { type: 'verify.attempt.delivered', data },
	});
});
