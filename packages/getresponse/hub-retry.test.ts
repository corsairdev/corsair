import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { getresponse } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so the retry has to
// route without them. GetResponse's own headers (X-Webhook-Type, X-Webhook-ID,
// X-Request-ID) survive, but routing reads only the body.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'x-webhook-type': 'contact_added',
	'x-webhook-id': '6c1f2a5e-91b4-4d1a-8b3e-0d2f7c9a1e44',
	'x-request-id': 'b4e1c0d2-7a9f-4c3b-a2e1-5f6d7c8b9a01',
	'x-webhook-secret': 'not-a-header-getresponse-sends',
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

const account = { accountId: 'def456' };
const event = { occurredAt: '2021-04-27T12:56:00+00:00' };
const contact = {
	contactId: 'abc123',
	email: 'friend@contoso.com',
	href: 'https://api.getresponse.com/v3/contacts/abc123',
	campaign: { campaignId: 'bcd234', name: 'my_first_campaign' },
};

it.each([
	['contacts.added', { type: 'contact_added', contact, account, event }],
	[
		'messages.linkClicked',
		{
			type: 'contact_clicked_message_link',
			contact,
			message: {
				resourceType: 'newsletters',
				resourceId: 'cde345',
				subject: 'My First Newsletter',
			},
			clickTrack: {
				clickTrackId: 'efg567',
				name: 'Link 1',
				url: 'https://contoso.com/spring-sale',
			},
			account,
			event,
		},
	],
	[
		'imports.finished',
		{
			type: 'contacts_import_finished',
			status: 'OK',
			account,
			import: { importId: 'abc456' },
		},
	],
	[
		'deliveries.batch',
		[
			{ type: 'contact_added', contact, account, event },
			{ type: 'contact_removed_link', contact, account, event },
		],
	],
])('routes a Hub retry of %s that carries no secret', async (action, body) => {
	expect(retryHeaders).not.toHaveProperty('x-webhook-secret');
	const result = await processWebhook(
		createCorsair({ plugins: [getresponse()] }),
		retryHeaders,
		JSON.stringify(body),
		undefined,
		{ plugin: 'getresponse', hubVerified: true },
	);
	expect(result).toMatchObject({
		plugin: 'getresponse',
		action,
		response: { success: true, status: 'OK' },
	});
});
