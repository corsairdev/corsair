import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import type { WebhookContractRequest } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import { tickettailor } from './index';
import { webhookSchemas, webhooks } from './webhooks';

const secret = randomBytes(32).toString('hex');
const plugin = tickettailor({ webhookSecret: secret });
const webhookContract = plugin.webhookContract!;
const corsair = createCorsair({ plugins: [plugin] });
const hub = createCorsair({ plugins: [tickettailor()] });
const header = 'tickettailor-webhook-signature';
// Event names, timestamps and resource IDs from Ticket Tailor's examples.
const notifications = [
	['ORDER_V2.CREATED', 'orders.created', 'or_737352'],
	['ORDER_V2.UPDATED', 'orders.updated', 'or_737352'],
	['ISSUED_TICKET.CREATED', 'issuedTickets.created', 'it_50198'],
	['ISSUED_TICKET.UPDATED', 'issuedTickets.updated', 'it_50198'],
	['ISSUED_MEMBERSHIP.CREATED', 'issuedMemberships.created', 'im_123'],
	['ISSUED_MEMBERSHIP.UPDATED', 'issuedMemberships.updated', 'im_123'],
	['EVENT.CREATED', 'events.created', 'ev_1'],
	['EVENT.UPDATED', 'events.updated', 'ev_1'],
	['EVENT.DELETED', 'events.deleted', 'ev_1'],
	['WAITLIST_SIGNUP.CREATED', 'waitlistSignups.created', 'wa_83'],
	['BASKET.EXPIRED', 'baskets.expired', 'or_737352'],
] as const;
function delivery(
	event: string,
	id: string,
	offset = 0,
): WebhookContractRequest {
	const rawBody = JSON.stringify({
		id: 'wh_15',
		created_at: '2025-01-01 10:00:00',
		event,
		resource_url: 'https://example.com/?email=private@example.com',
		payload: {
			id,
			email: 'private@example.com',
			name: 'Café 🧡',
			barcode: 'private',
		},
	});
	const time = Math.floor(Date.now() / 1000) + offset;
	const digest = createHmac('sha256', secret)
		.update(String(time) + rawBody)
		.digest('hex');
	return {
		headers: { [header]: 't=' + time + ',v1=' + digest },
		rawBody,
		url: 'https://example.com/webhooks',
		query: {},
	};
}

it.each(notifications)(
	'verifies and routes %s, including Hub retries without signature headers',
	async (event, path, id) => {
		const request = delivery(event, id);
		expect(await webhookContract.verify(request, secret)).toBe(true);
		expect(webhookContract.eventName(request)).toBe(path);
		const expected = {
			plugin: 'tickettailor',
			action: path,
			response: { success: true },
		};
		expect(
			await processWebhook(corsair, request.headers, request.rawBody),
		).toMatchObject(expected);
		expect(
			await processWebhook(hub, {}, request.rawBody, undefined, {
				plugin: 'tickettailor',
				hubVerified: true,
			}),
		).toMatchObject(expected);
		expect(
			webhookSchemas[path]?.response.parse(JSON.parse(request.rawBody)),
		).toEqual({
			id: 'wh_15',
			created_at: '2025-01-01 10:00:00',
			event,
			payload: { id },
		});
	},
);

it('checks the original bytes and returns identifiers without the customer payload', async () => {
	const req = delivery('ORDER_V2.CREATED', 'or_1');
	const result = await webhooks.orders.created.handler(
		{ key: secret } as never,
		{
			headers: { 'TicketTailor-Webhook-Signature': req.headers[header] },
			rawBody: req.rawBody,
			payload: { event: 'EVENT.CREATED' },
		},
	);
	expect(result).toEqual({
		success: true,
		data: {
			id: 'wh_15',
			created_at: '2025-01-01 10:00:00',
			event: 'ORDER_V2.CREATED',
			payload: { id: 'or_1' },
		},
	});
	expect(
		await webhooks.events.created.handler({ key: secret } as never, {
			...req,
			payload: {},
		}),
	).toMatchObject({ success: false });
	expect(
		await webhookContract.verify(
			{ ...req, rawBody: req.rawBody + ' ' },
			secret,
		),
	).toBe(false);
	expect(await webhookContract.verify(req, '')).toBe(false);
	expect(await webhookContract.verify(req, secret + 'x')).toBe(false);
	expect(await webhookContract.verify(req, secret + 'x,' + secret)).toBe(true);
	expect(await webhookContract.verify({ ...req, headers: {} }, secret)).toBe(
		false,
	);
	expect(
		await webhookContract.verify(
			{
				...req,
				headers: {
					...req.headers,
					[header.toUpperCase()]: req.headers[header],
				},
			},
			secret,
		),
	).toBe(false);
	expect(
		await webhookContract.verify(
			{ ...req, headers: { [header]: req.headers[header] + ',extra=123' } },
			secret,
		),
	).toBe(false);
	expect(
		await webhookContract.verify(
			delivery('ORDER_V2.CREATED', 'or_1', -301),
			secret,
		),
	).toBe(false);
	expect(
		await webhookContract.verify(
			delivery('ORDER_V2.CREATED', 'or_1', 3600),
			secret,
		),
	).toBe(false);
	expect(webhookContract.eventName(delivery('UNKNOWN.EVENT', 'id'))).toBeNull();
	expect(webhookContract.eventName({ ...req, rawBody: '{' })).toBeNull();
	expect(webhookContract.eventName({ ...req, rawBody: '{}' })).toBeNull();
});

it('rejects forged deliveries before any user hook and ignores a forged Hub header', async () => {
	const before = jest
		.fn()
		.mockImplementation((ctx, args) => ({ ctx, args, continue: true }));
	const after = jest.fn();
	const client = createCorsair({
		plugins: [
			tickettailor({
				webhookSecret: secret,
				webhookHooks: { events: { created: { before, after } } },
			}),
		],
	});
	const req = delivery('EVENT.CREATED', 'ev_1');
	expect(
		await processWebhook(
			client,
			{ ...req.headers, 'x-corsair-signature': 'forged', hubVerified: 'true' },
			req.rawBody + ' ',
		),
	).toMatchObject({ response: { success: false, statusCode: 401 } });
	expect(before).not.toHaveBeenCalled();
	expect(after).not.toHaveBeenCalled();
	expect(await processWebhook(client, req.headers, req.rawBody)).toMatchObject({
		response: { success: true },
	});
	expect(before).toHaveBeenCalledTimes(1);
	expect(after).toHaveBeenCalledTimes(1);
	expect(before.mock.calls[0]?.[1].payload.payload).toEqual({ id: 'ev_1' });
	expect(after.mock.calls[0]?.[1].data.payload).toEqual({ id: 'ev_1' });
});
