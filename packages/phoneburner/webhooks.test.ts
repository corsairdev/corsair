import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { phoneburner } from './index';
import { webhookContract, webhookSchemas } from './webhooks';

// The known example of PhoneBurner's signature guide, slashes escaped as sent.
const guide = {
	secret: '00112233445566778899aabbccddeeff00112233',
	body: String.raw`{"status":"Connected","duration":73,"start_time":"2026-06-28 16:21:07","end_time":"2026-06-28 16:22:20","call_id":"a2226680-221a-492f-8986-8b4f3e001312","direction":"outbound","call_notes":["Spoke with the decision maker, following up next week"],"recording_url_public":"https:\/\/app.example.com\/recording\/pub\/9b1c2a7f.mp3","follow_up":"2026-07-06 09:00:00","contact":{"crm_name":"hubspot","crm_id":"199251909638","phone":"+19012954326"},"custom_data":{"pb_user_id":"21791","slug":"aa11bb22cc33dd44ee55ff6677889900aabbccdd"}}`,
	header:
		'sha256=63129e64ba06cbea9b26c15d90c2d8af98b976c0c8f3622c10835e77d8cca1ef',
};
const secret = 'signing-secret';
const custom_data = { crm_list_id: 'list-77' };
const person = {
	user_id: 1318004417,
	phone: '5125550143',
	first_name: 'Jordan',
};
const sms = (event: string) => ({
	event_id: '123456:' + event,
	event,
	timestamp: '2026-11-12T09:04:05-06:00',
	message: {
		id: 123456,
		thread_id: 7890,
		text: 'Yes, I can talk at 3pm.',
		media_count: 0,
	},
	user: { id: 1302441871, number: '+15125550100' },
	contact_number: '+15125550143',
	contacts: [{ id: 1318004417, first_name: 'Jordan' }],
});
const calls = { callId: '3133482716', dialSessionId: '48213907' };
// Payloads of the webhook guide, shortened, with what the handler gives for each.
const samples: [string, string, object, object][] = [
	[
		'calls',
		'ended',
		{
			delivery_id: '6f1c2b8e',
			dispositioned_at: '2026-11-12T16:04:52Z',
			status: 'Set Appointment',
			call_id: 3133482716,
			ds_id: 48213907,
			connected: '1',
			call_notes: ['Interested'],
			contact: person,
			custom_data,
		},
		{
			event: 'call.ended',
			deliveryId: '6f1c2b8e',
			at: '2026-11-12T16:04:52Z',
			...calls,
			contactIds: ['1318004417'],
			disposition: 'Set Appointment',
		},
	],
	[
		'calls',
		'transcribed',
		{
			event: 'transcript.available',
			call_id: 3133482716,
			ds_id: 48213907,
			transcript_id: '5f0c1e9a',
			summary: 'Jordan wants pricing.',
			contact: person,
		},
		{
			event: 'transcript.available',
			...calls,
			transcriptId: '5f0c1e9a',
			contactIds: ['1318004417'],
		},
	],
	[
		'contacts',
		'displayed',
		{
			endpoint: 'https://crm.example.com/hook',
			contact_user_id: 1318004417,
			lead_id: 'crm-lead-1001',
			custom_data,
		},
		{ event: 'contact.displayed', contactIds: ['1318004417'] },
	],
	[
		'contacts',
		'optedOut',
		[{ user_id: '1318004417', first_name: 'Jordan', raw_phone: '5125550143' }],
		{ event: 'contact.opted_out', contactIds: ['1318004417'] },
	],
	[
		'contacts',
		'activity',
		{
			event: {
				activity_code: 'dial',
				activity: 'Called a Prospect',
				timestamp: '2026-11-12T10:04:46.000-06:00',
				message: 'Called Jordan Sample',
			},
			contact: { id: 1318004417, lead_id: 101 },
		},
		{
			event: 'contact.activity',
			at: '2026-11-12T10:04:46.000-06:00',
			activity: 'dial',
			contactIds: ['1318004417'],
		},
	],
	[
		'messages',
		'received',
		sms('sms.received'),
		{
			event: 'sms.received',
			deliveryId: '123456:sms.received',
			at: '2026-11-12T09:04:05-06:00',
			contactIds: ['1318004417'],
			message: {
				id: '123456',
				threadId: '7890',
				from: '+15125550143',
				text: 'Yes, I can talk at 3pm.',
				mediaCount: 0,
			},
		},
	],
	...['sent', 'delivered', 'failed'].map(
		(action): [string, string, object, object] => [
			'messages',
			action,
			sms('sms.' + action),
			{
				event: 'sms.' + action,
				deliveryId: '123456:sms.' + action,
				at: '2026-11-12T09:04:05-06:00',
				contactIds: ['1318004417'],
			},
		],
	),
];
const sign = (body: string) =>
	'sha256=' + createHmac('sha256', secret).update(body).digest('hex');
const request = (rawBody: string, signature = sign(rawBody)) => ({
	url: 'https://example.org/hook',
	query: {},
	rawBody,
	headers: { 'content-type': 'application/json', 'x-pb-signature': signature },
});

it('takes an example payload for no event', () => {
	// A list says it on each contact, any other body at the top.
	for (const [group, action, sample] of samples) {
		const name = webhookContract.eventName(request(JSON.stringify(sample)));
		expect(name).toBe(group + '.' + action);
		const example = Array.isArray(sample)
			? sample.map((c) => ({ ...c, test: true }))
			: { ...sample, test: true };
		expect(
			webhookContract.eventName(request(JSON.stringify(example))),
		).toBeNull();
	}
});
it("accepts PhoneBurner's own example and refuses anything else", () => {
	const { verify } = webhookContract;
	expect(verify(request(guide.body, guide.header), guide.secret)).toBe(true);
	expect(
		verify(
			request(guide.body.replaceAll('\\/', '/'), guide.header),
			guide.secret,
		),
	).toBe(false);
	expect(verify(request(guide.body, guide.header), secret)).toBe(false);
	expect(verify(request(guide.body, guide.header), '')).toBe(false);
	for (const bad of ['', guide.header.slice(7), 'sha256=abc'])
		expect(verify(request(guide.body, bad), guide.secret)).toBe(false);
});
it.each(samples)(
	'gives %s.%s its IDs',
	async (group, action, sample, expected) => {
		const before = jest.fn(async (ctx, args) => ({
			ctx,
			args,
			continue: true,
		}));
		const after = jest.fn();
		const app = createCorsair({
			plugins: [
				phoneburner({
					webhookSecret: secret,
					webhookHooks: { [group]: { [action]: { before, after } } },
				}),
			],
		});
		const body = JSON.stringify(sample);
		const name = (group + '.' + action) as keyof typeof webhookSchemas;
		expect(webhookContract.eventName(request(body))).toBe(name);
		const { response } = await processWebhook(app, request(body).headers, body);
		expect(response).toMatchObject({ success: true });
		const { data } = after.mock.calls[0][1];
		expect(JSON.parse(JSON.stringify(data))).toEqual(expected);
		const { payload } = before.mock.calls[0]![1];
		expect(webhookSchemas[name].payload.parse(payload)).toEqual(sample);
		// A forged delivery reaches neither hook.
		await processWebhook(app, request(body, sign(body + ' ')).headers, body);
		expect(before).toHaveBeenCalledTimes(1);
		expect(after).toHaveBeenCalledTimes(1);
	},
);
it('covers every event, and no others', () => {
	expect(Object.keys(webhookSchemas).sort()).toEqual(
		samples.map(([a, b]) => a + '.' + b).sort(),
	);
	// Call done from an embedded softphone has a secret of its own.
	for (const other of [
		guide.body,
		'{}',
		'[]',
		'text',
		'{"event":"sms.queued"}',
	])
		expect(webhookContract.eventName(request(other))).toBeNull();
});
