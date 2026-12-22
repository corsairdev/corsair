import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import type { CorsairWebhook } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import type { SquarespaceContext } from '../index';
import { squarespace } from '../index';
import {
	matchSquarespaceWebhook,
	protectSquarespaceWebhookHooks,
	squarespaceWebhookSchemas,
	squarespaceWebhooks,
} from './index';

const secret = Buffer.from('fixture-signing-secret').toString('hex');
const ctx = { key: secret } as SquarespaceContext;
const examples = {
	'order.create': { orderId: 'fixture-order' },
	'order.update': { orderId: 'fixture-order', update: 'FULFILLED' },
	'contact.create': { id: 'fixture-contact', firstName: 'Example' },
	'contact.update': { id: 'fixture-contact', lastName: 'Example' },
	'contact.delete': {
		id: 'fixture-contact',
		deletedOn: '2026-12-08T12:00:00Z',
	},
	'address.create': { contactId: 'fixture-contact', addressBookEntries: [{}] },
	'address.update': { contactId: 'fixture-contact', addressBookEntries: [{}] },
	'address.delete': {
		contactId: 'fixture-contact',
		addressBookEntryIds: ['fixture-address'],
	},
	'extension.uninstall': { clientId: 'fixture-client' },
};
const handlers = Object.fromEntries(
	Object.entries(squarespaceWebhooks).flatMap(([resource, operations]) =>
		Object.entries(operations).map(([action, endpoint]) => [
			`${resource}.${action}`,
			endpoint,
		]),
	),
) as Record<string, CorsairWebhook<SquarespaceContext>>;

it.each(Object.entries(examples))(
	'%s authenticates and parses its notification',
	async (topic, data) => {
		const payload = {
			id: 'fixture-notification',
			websiteId: 'fixture-site',
			subscriptionId: 'fixture-subscription',
			createdOn: '2026-12-08T12:00:00Z',
			topic,
			data,
		};
		const rawBody = JSON.stringify(payload, null, 2);
		const headers = {
			'Squarespace-Signature': createHmac('sha256', Buffer.from(secret, 'hex'))
				.update(rawBody)
				.digest('hex'),
		};
		const handler = handlers[topic];
		expect(matchSquarespaceWebhook({ headers, body: rawBody })).toBe(true);
		expect(handler?.match({ headers, body: payload })).toBe(true);
		expect(
			squarespaceWebhookSchemas[topic]?.payload.safeParse(payload).success,
		).toBe(true);
		await expect(
			handler?.handler(ctx, { headers, rawBody, payload }),
		).resolves.toEqual({ success: true, data: payload });
		await expect(
			handler?.handler(ctx, { headers, rawBody: rawBody + ' ', payload }),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	},
);

it('keeps forged direct deliveries out of before hooks', async () => {
	const before = jest.fn((hookCtx, request) => ({
		ctx: hookCtx,
		args: request,
	}));
	const hook = protectSquarespaceWebhookHooks({ order: { create: { before } } })
		?.order?.create;
	const payload = {
		id: 'notification-id',
		websiteId: 'website-id',
		subscriptionId: 'subscription-id',
		createdOn: '2026-12-08T12:00:00Z',
		topic: 'order.create' as const,
		data: { orderId: 'order-id' },
	};
	const rawBody = JSON.stringify(payload);
	const headers = {
		'Squarespace-Signature': createHmac('sha256', Buffer.from(secret, 'hex'))
			.update(rawBody)
			.digest('hex'),
	};
	const forged = { headers, rawBody: rawBody + ' ', payload };
	const untouched = await hook?.before?.(ctx, forged);
	expect(before).not.toHaveBeenCalled();
	expect(untouched?.args).toBe(forged);
	await expect(
		squarespaceWebhooks.order.create.handler(ctx, forged),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
	await hook?.before?.(ctx, { headers, rawBody, payload });
	await hook?.before?.(ctx, {
		headers,
		rawBody: rawBody + ' ',
		payload,
		hubVerified: true,
	});
	expect(before).toHaveBeenCalledTimes(2);
});

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so the retry has to
// route without them.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

it.each(Object.entries(examples))(
	'routes a Hub retry of %s that carries no signature headers',
	async (topic, data) => {
		const headers = Object.fromEntries(
			Object.entries({
				'content-type': 'application/json',
				'squarespace-signature': 'a'.repeat(64),
			}).filter(([header]) => !HUB_UNSTORED_HEADER.test(header)),
		);
		const result = await processWebhook(
			createCorsair({ plugins: [squarespace()] }),
			headers,
			JSON.stringify({
				id: 'fixture-notification',
				websiteId: 'fixture-site',
				subscriptionId: 'fixture-subscription',
				createdOn: '2026-12-08T12:00:00Z',
				topic,
				data,
			}),
			undefined,
			{ plugin: 'squarespace', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'squarespace',
			action: topic,
			response: { success: true },
		});
	},
);
