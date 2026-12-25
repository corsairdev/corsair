import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { chatbase } from './index';
import { webhookContract as contract, webhookSchemas } from './webhooks';

const secret = 'fixture-secret';
const conversationId = 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d';
// Payloads from https://www.chatbase.com/docs/developer-guides/webhooks
const deliveries: [string, string, object, object][] = [
	[
		'leads.submitted',
		'leads.submit',
		{
			conversationId,
			customerEmail: 'example@chatbase.co',
			customerName: 'Example',
			customerPhone: '123',
			customFields: { 'Company name': 'Acme', 'Team size': 12 },
		},
		{
			name: 'Example',
			email: 'example@chatbase.co',
			phone: '123',
			fields: { 'Company name': 'Acme', 'Team size': 12 },
		},
	],
	[
		'data.collected',
		'order_details_collect_data.submit',
		{ conversationId, customFields: { 'Order number': 'SL-20417' } },
		{ action: 'order_details', fields: { 'Order number': 'SL-20417' } },
	],
	[
		'forms.submitted',
		'Contact us_custom_form.submit',
		{ conversationId, data: { size: 'L' }, error: null },
		{ action: 'Contact us', fields: { size: 'L' }, error: null },
	],
	[
		'calls.summarized',
		'phone_call.summary',
		{
			conversationId,
			callSummary: 'Asked for a refund.',
			duration: 62,
			callerNumber: '4155552671',
			calledNumber: '+14155550100',
		},
		{
			summary: 'Asked for a refund.',
			duration: 62,
			callerNumber: '4155552671',
		},
	],
];
// The vendor's sample: HMAC-SHA1 of the raw body, as hex.
const signed = (rawBody: string) => ({
	'x-chatbase-signature': createHmac('sha1', secret)
		.update(rawBody)
		.digest('hex'),
});

it.each(deliveries)(
	'verifies and reads %s',
	async (name, eventType, payload, data) => {
		const [group, action] = name.split('.');
		const before = jest.fn((ctx, args) => ({ ctx, args, continue: true }));
		const after = jest.fn();
		const app = createCorsair({
			plugins: [
				chatbase({
					webhookSecret: secret,
					webhookHooks: { [group!]: { [action!]: { before, after } } },
				}),
			],
		});
		const rawBody = JSON.stringify({
			eventType,
			chatbotId: 'agent-1',
			payload,
		});
		const headers = signed(rawBody);
		const request = { headers, rawBody, query: {}, url: 'https://example.org' };
		expect(await contract.verify(request, secret)).toBe(true);
		expect(contract.eventName(request)).toBe(name);
		expect(
			await contract.verify({ ...request, rawBody: rawBody + ' ' }, secret),
		).toBe(false);
		expect(await contract.verify(request, 'other')).toBe(false);
		expect(await contract.verify(request, 'other ' + secret)).toBe(true);
		expect(await contract.verify(request, '')).toBe(false);
		const result = await processWebhook(app, headers, rawBody);
		// The published schema describes exactly what a before hook gets.
		const { payload: got } = before.mock.calls[0]![1];
		expect(webhookSchemas[name!]!.payload.strict().parse(got)).toEqual(got);
		expect(result.response).toMatchObject({ success: true });
		const read = after.mock.calls[0]?.[1].data;
		expect(read).toMatchObject({ ...data, agentId: 'agent-1', conversationId });
		expect(read.deliveryId).toMatch(/^[a-f0-9]{32}$/);
	},
);

it('leaves events alone that it does not know', () => {
	const rawBody = JSON.stringify({
		eventType: 'agent.renamed',
		chatbotId: 'agent-1',
		payload: {},
	});
	expect(
		contract.eventName({
			headers: signed(rawBody),
			rawBody,
			query: {},
			url: '',
		}),
	).toBeNull();
});

it('refuses the signature format of the audit log webhook', async () => {
	const rawBody = '{"id":"1"}';
	const headers = { 'x-chatbase-signature': 'v1=' + 'a'.repeat(64) };
	expect(
		await contract.verify({ headers, rawBody, query: {}, url: '' }, secret),
	).toBe(false);
});
