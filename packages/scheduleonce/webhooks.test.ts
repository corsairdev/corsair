import { createHmac } from 'node:crypto';
import { logEventFromContext } from 'corsair/core';
import { BookingWebhooks, ConversationWebhooks } from './webhooks/events';
import {
	createScheduleonceFamilyMatch,
	createScheduleonceMatch,
	matchScheduleonceWebhook,
	ONCEHUB_SIGNATURE_HEADER,
	SCHEDULEONCE_WEBHOOK_TYPES,
	verifyScheduleonceWebhook,
} from './webhooks/types';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const mockLog = jest.mocked(logEventFromContext);
const SECRET = 'oncehub-endpoint-signing-secret';

beforeEach(() => mockLog.mockClear());

function envelope(type = 'booking.scheduled') {
	return {
		id: 'EVNT-2AB8RJY3LF',
		object: 'event',
		creation_time: '2021-01-20T12:10:03.140Z',
		type,
		api_version: 'v2',
		data: { object: 'booking', id: 'BKNG-J4FR05BKEWEX', status: 'scheduled' },
	};
}

// The exact signature scheme: HMAC-SHA256(secret, `${t}.${rawBody}`),
// header `t=<unix seconds>,s=<hex>`.
function signedHeader(
	body: string,
	secret = SECRET,
	timestamp = Math.floor(Date.now() / 1000),
) {
	const s = createHmac('sha256', secret)
		.update(`${timestamp}.${body}`)
		.digest('hex');
	return `t=${timestamp},s=${s}`;
}

// header or secret of null means the delivery / configuration lacks it; a
// default parameter cannot express that, because undefined re-triggers the
// default and would send a signed header or the real secret instead.
function verify(
	body: string,
	header: string | null = signedHeader(body),
	secret: string | null = SECRET,
) {
	const headers: Record<string, string | string[]> = {};
	if (header !== null) headers[ONCEHUB_SIGNATURE_HEADER] = header;
	return verifyScheduleonceWebhook(
		{
			payload: JSON.parse(body),
			headers,
			rawBody: body,
			hubVerified: false,
		},
		secret ?? undefined,
	);
}

describe('verifyScheduleonceWebhook', () => {
	const body = JSON.stringify(envelope());

	it('accepts a real signature over the raw body', () => {
		expect(verify(body)).toEqual({ valid: true });
	});

	it('rejects a body that was tampered with after signing', () => {
		expect(verify(body, signedHeader(body)).valid).toBe(true);
		const tampered = body.replace('scheduled', 'completed');
		expect(verify(tampered, signedHeader(body)).error).toBe(
			'Oncehub-Signature does not match the delivery body',
		);
	});

	it('rejects a signature made with a different secret', () => {
		expect(verify(body, signedHeader(body, 'another-secret')).valid).toBe(
			false,
		);
	});

	it('rejects a timestamp older than the 300s replay tolerance', () => {
		const stale = Math.floor(Date.now() / 1000) - 301;
		expect(verify(body, signedHeader(body, SECRET, stale)).error).toContain(
			'possible replay',
		);
		// Just inside the tolerance window.
		const fresh = Math.floor(Date.now() / 1000) - 299;
		expect(verify(body, signedHeader(body, SECRET, fresh)).valid).toBe(true);
	});

	it('rejects a delivery with no signature header', () => {
		expect(verify(body, null).error).toBe(
			`Missing ${ONCEHUB_SIGNATURE_HEADER} header`,
		);
	});

	it('rejects a delivery signed with the wrong plugin header', () => {
		const req = {
			payload: JSON.parse(body),
			headers: { 'x-scheduleonce-signature': signedHeader(body) },
			rawBody: body,
		};
		expect(verifyScheduleonceWebhook(req, SECRET).valid).toBe(false);
	});

	it('rejects when no signing secret is configured', () => {
		expect(verify(body, signedHeader(body), null).error).toContain(
			'No ScheduleOnce webhook signing secret is set',
		);
	});

	it.each([
		['not key=value at all', 'garbage'],
		['no timestamp', 's=deadbeef'],
		['no signature', 't=1700000000'],
		['a non-numeric timestamp', 't=soon,s=deadbeef'],
		['an empty signature', 't=1700000000,s='],
	])('rejects a malformed header: %s', (_, header) => {
		expect(verify(body, header).error).toContain('Malformed');
	});

	it('accepts when one of several s= values matches (key rotation)', () => {
		const t = Math.floor(Date.now() / 1000);
		const rotated = signedHeader(body, 'old-secret', t);
		const current = signedHeader(body, SECRET, t);
		const header = `t=${t},${rotated.slice(rotated.indexOf(','))},${current.slice(current.indexOf(','))}`;
		expect(verify(body, header).valid).toBe(true);
		expect(
			verify(body, `t=${t},s=${'0'.repeat(64)},s=${'f'.repeat(64)}`).valid,
		).toBe(false);
	});

	it('verifies against the raw bytes, not a re-serialized payload', () => {
		// Whitespace a JSON re-serialization would drop; the signature only
		// holds if the handler kept the exact string.
		const spaced =
			'{ "id" :  "EVNT-2AB8RJY3LF",\n\t"object":"event", "type" :"booking.scheduled",  ' +
			'"creation_time" : "2021-01-20T12:10:03.140Z", "api_version":"v2", ' +
			'"data": { "object" :  "booking", "id":"BKNG-J4FR05BKEWEX" } }';
		expect(verify(spaced)).toEqual({ valid: true });
	});

	it('accepts header names in any case', () => {
		const req = {
			payload: JSON.parse(body),
			headers: { 'Oncehub-Signature': signedHeader(body) },
			rawBody: body,
		};
		expect(verifyScheduleonceWebhook(req, SECRET).valid).toBe(true);
	});
});

describe('matchers', () => {
	it('detects the oncehub-signature header and ignores other headers', () => {
		expect(
			matchScheduleonceWebhook({
				headers: { [ONCEHUB_SIGNATURE_HEADER]: 't=1,s=aa' },
				body: envelope(),
			}),
		).toBe(true);
		expect(
			matchScheduleonceWebhook({
				headers: { 'x-scheduleonce-signature': 't=1,s=aa' },
				body: envelope(),
			}),
		).toBe(false);
		expect(matchScheduleonceWebhook({ headers: {}, body: envelope() })).toBe(
			false,
		);
	});

	it('routes each OnceHub type to exactly one webhook entry', () => {
		for (const [event, types] of Object.entries(SCHEDULEONCE_WEBHOOK_TYPES)) {
			const body = envelope(types[0]);
			for (const [other, otherTypes] of Object.entries(
				SCHEDULEONCE_WEBHOOK_TYPES,
			)) {
				expect(createScheduleonceMatch(otherTypes)({ headers: {}, body })).toBe(
					other === event,
				);
			}
		}
	});

	it('does not match a non-JSON or non-event body', () => {
		const match = createScheduleonceMatch(
			SCHEDULEONCE_WEBHOOK_TYPES.bookingScheduled,
		);
		expect(match({ headers: {}, body: 'not json' })).toBe(false);
		expect(match({ headers: {}, body: { nope: true } })).toBe(false);
		expect(match({ headers: {}, body: [envelope()] })).toBe(false);
	});
});

describe('handlers', () => {
	function handle(
		webhook: { handler: (ctx: never, request: never) => Promise<unknown> }, // unknown: each handler resolves its own event payload type
		body: string,
		// null header = the delivery carried no signature header.
		header: string | null = signedHeader(body),
		key: string | undefined = SECRET,
	) {
		const headers: Record<string, string | string[]> = {};
		if (header !== null) headers[ONCEHUB_SIGNATURE_HEADER] = header;
		return webhook.handler(
			{ key } as never,
			{
				payload: JSON.parse(body),
				headers,
				rawBody: body,
				hubVerified: false,
			} as never,
		) as Promise<{
			success: boolean;
			statusCode?: number;
			error?: string;
			data?: Record<string, unknown>; // unknown: the parsed envelope, one shape per event
		}>;
	}

	it('returns the parsed booking event on a valid signature', async () => {
		const body = JSON.stringify(envelope('booking.scheduled'));
		const result = await handle(BookingWebhooks.scheduled, body);
		expect(result.success).toBe(true);
		expect(result.data).toMatchObject({
			type: 'booking.scheduled',
			data: { object: 'booking', id: 'BKNG-J4FR05BKEWEX' },
		});
		expect(mockLog).toHaveBeenCalledWith(
			expect.anything(),
			'scheduleonce.webhook.booking.scheduled',
			{ type: 'booking.scheduled', id: 'EVNT-2AB8RJY3LF' },
			'completed',
		);
	});

	it('throws on a failed signature so the delivery is never acknowledged', async () => {
		const body = JSON.stringify(envelope());
		await expect(
			handle(BookingWebhooks.booking, body, 't=1700000000,s=deadbeef'),
		).rejects.toThrow('Oncehub-Signature does not match');
		await expect(handle(BookingWebhooks.booking, body, null)).rejects.toThrow(
			`Missing ${ONCEHUB_SIGNATURE_HEADER} header`,
		);
	});

	it('rejects a payload that does not fit the event schema', async () => {
		// Signed and fresh, so verification passes; the payload is what fails
		// the schema: this envelope lost its `data` object entirely.
		const { data: _omitted, ...eventWithoutData } = envelope('booking.no_show');
		const body = JSON.stringify(eventWithoutData);
		const result = await handle(BookingWebhooks.noShow, body);
		expect(result.success).toBe(false);
		expect(result.statusCode).toBe(400);
	});

	it('accepts a conversation event with its loose data', async () => {
		const body = JSON.stringify(envelope('conversation.started'));
		const result = await handle(ConversationWebhooks.started, body);
		expect(result.success).toBe(true);
		expect(result.data).toMatchObject({ type: 'conversation.started' });
	});

	it('handles booking.reassigned with an expanded owner object', async () => {
		const event = envelope('booking.reassigned');
		const body = JSON.stringify({
			...event,
			data: {
				...event.data,
				owner: { id: 'USR-YX0J4ANZTV', object: 'user', status: 'active' },
			},
		});
		const result = await handle(BookingWebhooks.reassigned, body);
		expect(result.success).toBe(true);
		expect(result.data).toMatchObject({
			type: 'booking.reassigned',
			data: { owner: { id: 'USR-YX0J4ANZTV' } },
		});
	});

	it('routes an unhandled booking type to the catch-all handler', async () => {
		const body = JSON.stringify(envelope('booking.some_future_event'));
		const result = await handle(BookingWebhooks.booking, body);
		expect(result.success).toBe(true);
		expect(result.data).toMatchObject({ type: 'booking.some_future_event' });
	});
});

describe('family matchers', () => {
	it('take only types no specific handler covers', () => {
		const booking = createScheduleonceFamilyMatch('booking');
		const conversation = createScheduleonceFamilyMatch('conversation');
		const req = (type: string) => ({ headers: {}, body: envelope(type) });
		expect(booking(req('booking.scheduled'))).toBe(false);
		expect(booking(req('booking.reassigned'))).toBe(false);
		expect(booking(req('booking.new_kind'))).toBe(true);
		expect(booking(req('booking'))).toBe(true);
		expect(booking(req('conversation.started'))).toBe(false);
		expect(booking(req('bookingish'))).toBe(false);
		expect(conversation(req('conversation.started'))).toBe(false);
		expect(conversation(req('conversation.transferred'))).toBe(true);
	});
});
