import { createHmac } from 'node:crypto';
import { createCorsair, processWebhook } from 'corsair';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { trengo } from './index';

// A delivery is handled without a request to anyone.
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('offline'));
afterAll(() => {
	expect(mock).not.toHaveBeenCalled();
	mock.mockRestore();
});
const secret = 'my-secret';
const plugin = trengo({ key: 'fixture-token', webhookSecret: secret });
const contract = plugin.webhookContract!;
const now = () => Math.floor(Date.now() / 1000);
/** As https://developers.trengo.com/docs/verifiying-request: the seconds, ";", and HMAC-SHA256 of the seconds, a dot and the form that was posted. */
const signed = (fields: Record<string, string>, by = secret, time = now()) => {
	const rawBody = new URLSearchParams(fields).toString();
	const hash = createHmac('sha256', by)
		.update(`${time}.${rawBody}`)
		.digest('hex');
	return {
		rawBody,
		query: {},
		url: 'https://hooks.example.org/a',
		headers: {
			'Content-Type': 'application/x-www-form-urlencoded',
			'Trengo-Signature': `${time};${hash}`,
		} as Record<string, string>,
	};
};
const inbound = {
	message_id: '91823',
	ticket_id: '2501567',
	contact_id: '1832',
	message: 'private café & more?',
	contact_name: 'private',
	contact_email: 'private@example.com',
	contact_identifier: '+31600000000',
	channel_id: '736',
	'referral[source_type]': 'ad',
};
// Field names as https://developers.trengo.com/docs/payload lists them for each type.
const agent = { user_id: '12', user_name: 'private', user_email: 'private' };
const call = {
	channel_id: '736',
	ticket_id: '1',
	contact_id: '2',
	from: 'private',
	to: 'private',
};
const cases: [string, Record<string, string>, string, object][] = [
	[
		'INBOUND',
		inbound,
		'message.posted',
		{
			messageId: '91823',
			ticketId: '2501567',
			contactId: '1832',
			channelId: '736',
		},
	],
	[
		'OUTBOUND',
		{ ...inbound, ...agent },
		'message.posted',
		{
			messageId: '91823',
			ticketId: '2501567',
			contactId: '1832',
			channelId: '736',
			userId: '12',
		},
	],
	[
		'NOTE',
		{ message_id: '5', ticket_id: '1', message: 'private', ...agent },
		'message.noteAdded',
		{ messageId: '5', ticketId: '1', userId: '12' },
	],
	[
		'TICKET_LABEL_ADDED',
		{ ticket_id: '1', label_id: '7', label_name: 'private' },
		'ticket.labelChanged',
		{ ticketId: '1', labelId: '7' },
	],
	['TICKET_CREATED', { ticket_id: '1' }, 'ticket.changed', { ticketId: '1' }],
	[
		'TICKET_ASSIGNED',
		{
			ticket_id: '1',
			...agent,
			team_id: '3',
			team_name: 'private',
			assigned_to: 'TEAM',
		},
		'ticket.assigned',
		{ ticketId: '1', userId: '12', teamId: '3', assignedTo: 'TEAM' },
	],
	[
		'TICKET_MERGED',
		{ ticket_id: '1', merged_and_deleted_ticket_id: '2' },
		'ticket.merged',
		{ ticketId: '1', mergedTicketId: '2' },
	],
	[
		'TICKET_REOPENED',
		{ ticket_id: '1', status: 'OPEN' },
		'ticket.reopened',
		{ ticketId: '1', status: 'OPEN' },
	],
	[
		'VOICE_CALL_STARTED',
		{ ...call, direction: 'INBOUND' },
		'call.changed',
		{ ticketId: '1', contactId: '2', channelId: '736', direction: 'INBOUND' },
	],
	[
		'VOICE_CALL_RECORDED',
		{ ...call, direction: 'INBOUND', duration: '60', recording_url: 'private' },
		'call.changed',
		{
			ticketId: '1',
			contactId: '2',
			channelId: '736',
			direction: 'INBOUND',
			duration: '60',
		},
	],
	[
		'VOICE_CALL_MISSED',
		{ ...call, duration: '9', failure_reason: 'NO_AGENTS_AVAILABLE' },
		'call.missed',
		{
			ticketId: '1',
			contactId: '2',
			channelId: '736',
			duration: '9',
			failureReason: 'NO_AGENTS_AVAILABLE',
		},
	],
	[
		'VOICE_CALL_MISSED without a reason',
		call,
		'call.missed',
		{ ticketId: '1', contactId: '2', channelId: '736' },
	],
	[
		'VOICE_CALL_ROUTE_NUMBER',
		{
			channel_id: '736',
			ticket_id: '1',
			contact_id: '2',
			ivr_menu_route_number_id: '4',
			ivr_menu_id: '5',
			team_id: '3',
			phone_number: 'private',
		},
		'call.routed',
		{
			ticketId: '1',
			contactId: '2',
			channelId: '736',
			teamId: '3',
			menuId: '5',
			menuRouteId: '4',
		},
	],
	[
		'WHATSAPP_MESSAGE_DELIVERY_FAILED',
		{
			type: 'WHATSAPP_MESSAGE_DELIVERY_FAILED',
			message_id: '5',
			ticket_id: '1',
			channel_id: '736',
			contact_id: '2',
			contact_phone: 'private',
			whatsapp_message_id: 'wamid.1',
			'errors[0][code]': '131047',
			'errors[0][title]': 'private',
		},
		'message.failedOnWhatsApp',
		{
			messageId: '5',
			ticketId: '1',
			channelId: '736',
			contactId: '2',
			whatsappMessageId: 'wamid.1',
		},
	],
	[
		'WHATSAPP_MESSAGE_READ',
		{
			type: 'WHATSAPP_MESSAGE_READ',
			message_id: '5',
			ticket_id: '1',
			read_at: '2026-01-20 14:46:27',
		},
		'message.readOnWhatsApp',
		{ messageId: '5', ticketId: '1', readAt: '2026-01-20 14:46:27' },
	],
	[
		'FIRST_HUMAN_REPLY_TIME_CALCULATED',
		{ ticket_id: '1', first_human_response_time_with_business_hours: '30' },
		'ticket.firstReplyTimed',
		{ ticketId: '1' },
	],
	[
		'CONTACT_CREATED',
		{ contact_id: '2', name: 'private', email: 'private', phone: 'private' },
		'contact.changed',
		{ contactId: '2' },
	],
	[
		'CONTACT_DELETED',
		{ contact_id: '2' },
		'contact.changed',
		{ contactId: '2' },
	],
];

afterEach(() => {
	jest.useRealTimers();
});

test('accepts only what Trengo signed a moment ago', async () => {
	jest.useFakeTimers({ now: Date.UTC(2026, 0, 1) });
	const good = signed(inbound);
	expect(await contract.verify(good, secret)).toBe(true);
	expect(contract.eventName(good)).toBe('message.posted');
	for (const bad of [
		{ ...good, rawBody: good.rawBody.replace('91823', '91824') },
		signed(inbound, 'other'),
		signed(inbound, secret, now() - 301),
		signed(inbound, secret, now() + 301),
		{ ...good, headers: {} },
		{ ...good, headers: { ...good.headers, 'trengo-signature': '1;00' } },
	])
		expect(await contract.verify(bad, secret)).toBe(false);
	expect(await contract.verify(signed(inbound, ' '), ' ')).toBe(false);
	// The example on the page of the vendor, which is years old.
	expect(
		await contract.verify(
			{
				...good,
				headers: {
					'Trengo-Signature':
						'1569508124;1298b36aefaeb7e0e93073744b954266515b69304b3dfe044cbf7203525061f4',
				},
			},
			secret,
		),
	).toBe(false);
});

test.each(cases)(
	'%s arrives as an event with ids',
	async (_, fields, name, more) => {
		const [group, verb] = name.split('.');
		const seen = jest.fn();
		const corsair = createCorsair({
			plugins: [
				trengo({
					key: 'fixture-token',
					webhookSecret: secret,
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
		// Hub checks the raw form with the contract, then hands on its fields.
		const request = signed(fields);
		expect(await contract.verify(request, secret)).toBe(true);
		expect(contract.eventName(request)).toBe(name);
		const form = Object.fromEntries(new URLSearchParams(request.rawBody));
		expect(await processWebhook(corsair, request.headers, form)).toMatchObject({
			response: { success: false },
		});
		expect(seen).not.toHaveBeenCalled();
		expect(
			await processWebhook(corsair, request.headers, form, undefined, {
				plugin: 'trengo',
				hubVerified: true,
			}),
		).toMatchObject({
			plugin: 'trengo',
			action: name,
			response: { success: true },
		});
		const got = seen.mock.calls[0]![0];
		expect(JSON.parse(JSON.stringify(got))).toEqual({
			event: expect.any(String),
			...more,
		});
		expect(JSON.stringify(got)).not.toContain('private');
		expect(plugin.webhookSchemas![name]!.payload!.safeParse(got).success).toBe(
			true,
		);
	},
);

test('runs under the tenant whose secret fitted', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'trengo', 'harbor');
		const seen: string[] = [];
		const corsair = createCorsair({
			plugins: [
				trengo({
					webhookHooks: {
						message: {
							posted: {
								before: (ctx, args) => {
									seen.push(String(ctx.tenantId));
									return { ctx, args };
								},
							},
						},
					},
				}),
			],
			database: db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		const { keys } = corsair.withTenant('harbor').trengo;
		await keys.issue_new_dek();
		await keys.set_webhook_signature('harbor-secret');
		// The steps from the docs: check the raw form with the secret of a tenant, then hand over the fields with that tenant.
		const request = signed(inbound, 'harbor-secret');
		const stored = await keys.get_webhook_signature();
		expect(await contract.verify(request, stored!)).toBe(true);
		expect(
			await processWebhook(
				corsair,
				request.headers,
				Object.fromEntries(new URLSearchParams(request.rawBody)),
				{ tenantId: 'harbor' },
				{ plugin: 'trengo', hubVerified: true },
			),
		).toMatchObject({ action: 'message.posted', response: { success: true } });
		expect(seen).toEqual(['harbor']);
	} finally {
		cleanup();
	}
});

test('knows every event, and leaves others alone', () => {
	expect(new Set(cases.map(([, , name]) => name))).toEqual(
		new Set(Object.keys(plugin.webhookSchemas!)),
	);
	expect(contract.eventName(signed({}))).toBeNull();
	expect(
		contract.eventName(signed({ type: 'SOMETHING_NEW', ticket_id: '1' })),
	).toBeNull();
});
