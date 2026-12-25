import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair, processWebhook } from 'corsair';
import { teamupcalendar } from './index';

// The signed delivery Teamup tests its own library with: https://github.com/teamupcom/webhook-utils-php
const vendor: { secret: string; signature: string; body: string } = JSON.parse(
	readFileSync(join(__dirname, 'teamup-delivery.json'), 'utf8'),
);
const options = {
	key: 'fixture',
	calendarKey: 'ksmh1v99y2u1w168qn',
	webhookSecret: vendor.secret,
};
const plugin = teamupcalendar(options);
const contract = plugin.webhookContract!;
const signed = (rawBody: string, by = vendor.secret) => ({
	rawBody,
	query: {},
	url: 'https://hooks.example.org/a',
	headers: {
		'content-type': 'application/json',
		'teamup-signature': createHmac('sha256', by).update(rawBody).digest('hex'),
	},
});

test('accepts the delivery Teamup signed', async () => {
	const request = signed(vendor.body);
	expect(request.headers['teamup-signature']).toBe(vendor.signature);
	expect(await contract.verify(request, vendor.secret)).toBe(true);
	expect(contract.eventName(request)).toBe('signup.created');
});

const event = JSON.parse(vendor.body).dispatch[0].event;
// unknown: also shapes that Teamup would never send.
const body = (dispatch: unknown) =>
	JSON.stringify({ id: '01JB', calendar: 'jch4f8', dispatch });

test.each([
	['event.created', 'calendarEvent.created'],
	['event.modified', 'calendarEvent.changed'],
	['event.removed', 'calendarEvent.deleted'],
	['event_signup.created', 'signup.created'],
	['event_signup.modified', 'signup.changed'],
	['event_signup.removed', 'signup.deleted'],
	['event_comment.created', 'comment.created'],
	['event_comment.modified', 'comment.changed'],
	['event_comment.removed', 'comment.deleted'],
])('names %s and passes on ids only', async (trigger, name) => {
	const [group, verb] = name.split('.');
	const seen = jest.fn();
	const corsair = createCorsair({
		plugins: [
			teamupcalendar({
				...options,
				webhookHooks: {
					[group!]: {
						[verb!]: {
							before: (ctx: object, args: { payload: object }) => {
								seen(args.payload);
								return { ctx, args };
							},
						},
					},
				},
			}),
		],
	});
	// The guide shows one change, a real delivery holds a list.
	for (const dispatch of [{ trigger, event }, [{ trigger, event }]]) {
		seen.mockClear();
		const request = signed(body(dispatch));
		const result = await processWebhook(
			corsair,
			request.headers,
			request.rawBody,
		);
		expect(result).toMatchObject({
			plugin: 'teamupcalendar',
			action: name,
			response: { success: true },
		});
		const payload = seen.mock.calls[0]![0];
		expect(payload).toEqual({
			event: trigger,
			deliveryId: '01JB',
			calendar: 'jch4f8',
			changes: [
				{
					trigger,
					eventId: '180353891',
					seriesId: null,
					remoteId: null,
					subcalendarIds: [4822408],
				},
			],
		});
		expect(
			plugin.webhookSchemas![name]!.payload!.safeParse(payload).success,
		).toBe(true);
	}
});

test('names a delivery after its first known change and lists them all', () => {
	const request = signed(
		body([
			{ trigger: 'event.archived', event },
			{ trigger: 'event.modified', event },
			{ trigger: 'event_comment.created', event },
		]),
	);
	expect(contract.eventName(request)).toBe('calendarEvent.changed');
});

test('refuses what Teamup did not sign', async () => {
	const good = signed(vendor.body);
	for (const bad of [
		signed(vendor.body, 'another secret'),
		{ ...good, rawBody: good.rawBody.replace('180353891', '180353892') },
		{ ...good, rawBody: undefined },
		{ ...good, headers: {} },
		{ ...good, headers: { 'teamup-signature': 'abc' } },
		{
			...good,
			headers: { ...good.headers, 'Teamup-Signature': vendor.signature },
		},
	])
		expect(await contract.verify(bad as typeof good, vendor.secret)).toBe(
			false,
		);
	expect(await contract.verify(signed(vendor.body, ' '), ' ')).toBe(false);
	for (const other of ['', '[]', '{"id":5}', 'x', body([])])
		expect(contract.eventName({ ...good, rawBody: other })).toBeNull();
});

test('names the delivery of Teamup after its first trigger and lists both', async () => {
	const seen = jest.fn();
	const corsair = createCorsair({
		plugins: [
			teamupcalendar({
				...options,
				webhookHooks: {
					signup: {
						created: {
							before: (ctx, args) => {
								seen(args.payload);
								return { ctx, args };
							},
						},
					},
				},
			}),
		],
	});
	const { headers } = signed(vendor.body);
	const result = await processWebhook(corsair, headers, vendor.body);
	expect(result.action).toBe('signup.created');
	expect(
		seen.mock.calls[0]![0].changes.map(
			({ trigger }: { trigger: string }) => trigger,
		),
	).toEqual(['event_signup.created', 'event.modified']);
	for (const { description } of Object.values(plugin.webhookSchemas!))
		expect(description).toContain('changes lists them all');
});

test('answers the test request only until a secret is saved, and never an event', () => {
	const answer = (rawBody: string, secret: string) =>
		contract.handshake!({ ...signed(rawBody), rawBody }, secret);
	// Hub fills in a secret of its own until the one of Teamup is saved.
	for (const secret of ['', 'A'.repeat(43)]) {
		for (const test of ['', '{}', '{"id":"01JB"}', body([])])
			expect(answer(test, secret)).toEqual({ status: 200, body: { ok: true } });
		for (const real of [
			vendor.body,
			body({ trigger: 'event.created', event }),
			body([{ trigger: 'event.archived', event }]),
			'{"trigger":"event.created"}',
			'[]',
			'"x"',
			'{"dispatch":',
		])
			expect(answer(real, secret)).toBeNull();
	}
	for (const test of ['', '{}']) expect(answer(test, vendor.secret)).toBeNull();
});
