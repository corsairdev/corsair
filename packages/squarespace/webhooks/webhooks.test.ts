import { createHmac } from 'node:crypto';
import type { CorsairWebhook } from 'corsair/core';
import type { SquarespaceContext } from '../index';
import {
	matchSquarespaceWebhook,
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
