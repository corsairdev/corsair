import { createHmac } from 'node:crypto';
import type { SenderContext } from './context';
import {
	matchSenderWebhook,
	senderWebhooksNested,
	senderWebhookTopic,
	verifySenderSignature,
} from './webhooks';

const SECRET = 'whsec_example_not_a_real_secret';
const sign = (body: string, secret = SECRET) =>
	createHmac('sha256', secret).update(body).digest('hex');

const SUBSCRIBER = JSON.stringify({
	id: 'z61Z7gy',
	email: 'person@example.com',
	firstname: 'Jane',
	status: { email: 'active' },
	subscriber_tags: [{ id: 'eVnJVX', title: 'Newsletter' }],
	columns: [
		{
			id: 'avAlVe',
			title: 'First name',
			type: 'text',
			default: true,
			value: 'Jane',
		},
	],
	source: 'FORM',
});

function delivery(body: string, topic?: string, signature = sign(body)) {
	return {
		headers: {
			'content-type': 'application/json',
			'x-sender-hmac-sha256': signature,
		},
		body,
		rawBody: body,
		payload: JSON.parse(body) as never,
		query: topic ? { topic } : {},
	};
}

const ctx = { key: SECRET } as unknown as SenderContext;

describe('sender webhooks', () => {
	it('matches the reference test vector', () => {
		const body = '{"id":"z61Z7gy","email":"jane@example.com"}';
		expect(
			verifySenderSignature(
				{
					headers: {
						'X-Sender-Hmac-Sha256':
							'69c933cce4072bd906886e8b5e1d556fd5392dd7777870751935b68d46f4b31a',
					},
					rawBody: body,
				},
				SECRET,
			),
		).toBe(true);
	});

	it('accepts the old or new secret during a rotation', () => {
		const body = SUBSCRIBER;
		const both = `whsec_new, ${SECRET}`;
		expect(verifySenderSignature(delivery(body), both)).toBe(true);
		expect(
			verifySenderSignature(
				delivery(body, undefined, sign(body, 'whsec_new')),
				both,
			),
		).toBe(true);
		expect(
			verifySenderSignature(
				delivery(body, undefined, sign(body, 'whsec_other')),
				both,
			),
		).toBe(false);
	});

	it('refuses a wrong, missing or malformed signature', () => {
		const body = SUBSCRIBER;
		expect(
			verifySenderSignature(
				delivery(body, undefined, sign(body, 'other')),
				SECRET,
			),
		).toBe(false);
		expect(
			verifySenderSignature(delivery(body, undefined, 'abc'), SECRET),
		).toBe(false);
		expect(verifySenderSignature({ headers: {}, rawBody: body }, SECRET)).toBe(
			false,
		);
		expect(verifySenderSignature(delivery(body), '')).toBe(false);
	});

	it('reads the topic from the URL, else from the payload where it can', () => {
		expect(senderWebhookTopic(delivery(SUBSCRIBER, 'subscribers/new'))).toBe(
			'subscribers/new',
		);
		expect(senderWebhookTopic(delivery(SUBSCRIBER))).toBeUndefined();
		expect(
			senderWebhookTopic(delivery('{"id":"eVnJVX","title":"Newsletter"}')),
		).toBe('groups/new');
		expect(
			senderWebhookTopic(
				delivery(
					'{"id":"bk5X5J","title":"Nov","subject":"News","reply_to":"a@b.co"}',
				),
			),
		).toBe('campaigns/new');
		expect(
			senderWebhookTopic(
				delivery('{"email_id":"ep2W4y","subscriber":{"id":"z61Z7gy"}}'),
			),
		).toBe('bounces/new');
		expect(
			senderWebhookTopic(delivery(SUBSCRIBER, 'not/a-topic')),
		).toBeUndefined();
		// Not from Sender: no signature header.
		expect(
			matchSenderWebhook({
				headers: {},
				body: SUBSCRIBER,
				query: { topic: 'subscribers/new' },
			}),
		).toBe(false);
	});

	it('routes a delivery to one webhook and returns the verified payload', async () => {
		const request = delivery(SUBSCRIBER, 'groups/new-subscriber');
		const matched = [
			senderWebhooksNested.subscribers.created,
			senderWebhooksNested.subscribers.updated,
			senderWebhooksNested.subscribers.unsubscribed,
			senderWebhooksNested.groups.created,
			senderWebhooksNested.groups.subscriberAdded,
			senderWebhooksNested.groups.subscriberUnsubscribed,
			senderWebhooksNested.campaigns.created,
			senderWebhooksNested.bounces.created,
		].filter((hook) => hook.match(request));
		expect(matched).toEqual([senderWebhooksNested.groups.subscriberAdded]);
		const result = await senderWebhooksNested.groups.subscriberAdded.handler(
			ctx,
			request,
		);
		expect(result.success).toBe(true);
		expect(result.data).toMatchObject({ id: 'z61Z7gy', source: 'FORM' });
	});

	it('answers 401 to a bad signature and 400 to a body that is not a record', async () => {
		const bad = await senderWebhooksNested.subscribers.created.handler(
			ctx,
			delivery(SUBSCRIBER, 'subscribers/new', sign(SUBSCRIBER, 'wrong')),
		);
		expect(bad).toMatchObject({ success: false, statusCode: 401 });
		const body = '[1,2]';
		const invalid = await senderWebhooksNested.groups.created.handler(ctx, {
			...delivery('{}', 'groups/new'),
			rawBody: body,
			headers: { 'x-sender-hmac-sha256': sign(body) },
		});
		expect(invalid).toMatchObject({ success: false, statusCode: 400 });
	});

	it('skips its own check when the Hub verified the delivery', async () => {
		const result = await senderWebhooksNested.campaigns.created.handler(ctx, {
			...delivery(
				'{"id":"bk5X5J","subject":"News"}',
				'campaigns/new',
				'f'.repeat(64),
			),
			hubVerified: true,
		});
		expect(result.success).toBe(true);
	});
});
