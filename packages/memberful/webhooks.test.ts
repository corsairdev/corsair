import { createHmac, randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { memberful } from './index';
import { webhookContract as contract, webhookSchemas } from './webhooks';

const secret = randomBytes(24).toString('hex');
it('checks the documented signature before running hooks', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			memberful({
				webhookSecret: secret,
				webhookHooks: { members: { signedUp: { after } } },
			}),
		],
	});

	// https://memberful.com/docs/api-reference/webhooks, "Verify requests"
	const rawBody = JSON.stringify({
		event: 'member_signup',
		member: { id: 12, email: 'private@example.org', signup_method: 'checkout' },
	});
	const headers = {
		'X-Memberful-Webhook-Signature': createHmac('sha256', secret)
			.update(rawBody)
			.digest('hex'),
	};
	const expected = { memberId: 12 };

	const req = { headers, rawBody, query: {}, url: 'https://example.org/hook' };
	expect(await contract.verify(req, secret)).toBe(true);
	expect(await contract.verify(req, 'wrong')).toBe(false);
	expect(contract.eventName(req)).toBe('members.signedUp');
	const result = await processWebhook(app, headers, rawBody);
	expect(result.response).toMatchObject({ success: true });
	expect(after).toHaveBeenCalledTimes(1);
	expect(after.mock.calls[0]![1]).toMatchObject({ data: expected });
	expect(JSON.stringify(after.mock.calls[0]![1].data)).not.toContain(
		'private@example.org',
	);
});

// The sample payloads on Memberful's webhook event reference.
const examples: Record<string, Record<string, unknown>> = JSON.parse(
	readFileSync(join(__dirname, 'webhook-examples.json'), 'utf8'),
);
const sign = (body: string) => ({
	'x-memberful-webhook-signature': createHmac('sha256', secret)
		.update(body)
		.digest('hex'),
});
it('accepts the 22 published payloads and refuses altered ones', async () => {
	expect(Object.keys(examples)).toHaveLength(22);
	for (const [event, payload] of Object.entries(examples)) {
		const rawBody = JSON.stringify(payload);
		const req = {
			headers: sign(rawBody),
			rawBody,
			query: {},
			url: 'https://example.org',
		};
		expect(await contract.verify(req, secret)).toBe(true);
		expect(
			await contract.verify({ ...req, rawBody: rawBody + ' ' }, secret),
		).toBe(false);
		expect(contract.eventName(req)).toBe(names[event]);
	}
});
const names: Record<string, string> = {
	member_signup: 'members.signedUp',
	member_updated: 'members.updated',
	'member.deleted': 'members.deleted',
	'tax_id.updated': 'members.taxIdUpdated',
	'custom_fields.updated': 'members.customFieldsUpdated',
	'subscription.created': 'subscriptions.created',
	'subscription.updated': 'subscriptions.updated',
	'subscription.renewed': 'subscriptions.renewed',
	'subscription.activated': 'subscriptions.activated',
	'subscription.reactivated': 'subscriptions.reactivated',
	'subscription.deactivated': 'subscriptions.deactivated',
	'subscription.deleted': 'subscriptions.deleted',
	'order.purchased': 'orders.purchased',
	'order.refunded': 'orders.refunded',
	'order.suspended': 'orders.suspended',
	'order.completed': 'orders.completed',
	'subscription_plan.created': 'plans.created',
	'subscription_plan.updated': 'plans.updated',
	'subscription_plan.deleted': 'plans.deleted',
	'download.created': 'downloads.created',
	'download.updated': 'downloads.updated',
	'download.deleted': 'downloads.deleted',
};
it('names all 22 events and passes on the right IDs', async () => {
	expect(Object.keys(names)).toHaveLength(22);
	// Each event passes on its own record, so these stay unknown until toMatchObject reads them.
	const seen: Record<string, unknown> = {};
	const grab = (name: string) => ({
		after: async (_: unknown, r: { data?: unknown }) => {
			seen[name] = r.data;
		},
	});
	const app = createCorsair({
		plugins: [
			memberful({
				webhookSecret: secret,
				webhookHooks: {
					subscriptions: {
						updated: grab('updated'),
						renewed: grab('renewed'),
						reactivated: grab('back'),
						created: grab('joined'),
					},
					orders: { purchased: grab('order') },
					plans: { created: grab('plan') },
					downloads: { deleted: grab('download') },
					members: {
						customFieldsUpdated: grab('fields'),
						taxIdUpdated: grab('tax'),
					},
				},
			}),
		],
	});
	for (const body of [
		examples['subscription.updated'],
		examples['subscription.renewed'],
		examples['subscription.reactivated'],
		{
			event: 'subscription.created',
			subscription: {
				...(examples['subscription.created']!.subscription as object),
				member_id: 77,
			},
		},
		examples['order.purchased'],
		examples['subscription_plan.created'],
		examples['download.deleted'],
		examples['custom_fields.updated'],
		examples['tax_id.updated'],
	]) {
		const rawBody = JSON.stringify(body);
		await processWebhook(app, sign(rawBody), rawBody);
	}
	expect(seen.updated).toMatchObject({
		subscriptionId: 1,
		memberId: 6945121,
		managerId: 6945121,
		passId: 0,
		planId: 0,
		active: true,
		changedFields: ['plan_id', 'expires_at', 'autorenew'],
	});
	expect(seen.renewed).toMatchObject({
		subscriptionId: 1,
		orderUuid: '4DACB7B0-B728-0130-F9E8-102B343DC979',
	});
	expect(seen.back).toMatchObject({
		subscriptionId: 1,
		memberId: 6945121,
		passId: 0,
		active: true,
	});
	// Someone joined a group: the manager's ID is at the top of the subscription.
	expect(seen.joined).toMatchObject({ memberId: 6945121, managerId: 77 });
	expect(seen.order).toMatchObject({
		orderUuid: '4DACB7B0-B728-0130-F9E8-102B343DC979',
		passId: 0,
		memberId: 6945121,
		status: 'completed',
	});
	expect(seen.plan).toMatchObject({ planId: 0, passId: 0 });
	expect(seen.download).toMatchObject({ downloadId: 0 });
	expect(seen.fields).toEqual({
		kind: 'custom_fields.updated',
		memberId: 6945121,
	});
	expect(seen.tax).toEqual({ kind: 'tax_id.updated', memberId: 6945121 });
	expect(JSON.stringify(seen)).not.toContain('@');
});

it('publishes the record a before hook receives, for every event', async () => {
	const bodies = Object.values(examples);
	const seen = new Set<string>();
	for (const body of bodies) {
		const rawBody = JSON.stringify(body);
		const path = contract.eventName({
			headers: {},
			rawBody,
			query: {},
			url: 'https://example.org',
		})!;
		const [group, action] = path.split('.');
		const before = jest.fn(async (ctx, args) => ({ ctx, args }));
		const app = createCorsair({
			plugins: [
				memberful({
					webhookSecret: secret,
					webhookHooks: { [group!]: { [action!]: { before } } },
				}),
			],
		});
		const { response } = await processWebhook(app, sign(rawBody), rawBody);
		expect(response).toMatchObject({ success: true });
		const { payload } = before.mock.calls[0]![1];
		expect(webhookSchemas[path]!.payload.parse(payload)).toEqual(payload);
		seen.add(path);
	}
	expect([...seen].sort()).toEqual(Object.keys(webhookSchemas).sort());
});
