import { createHmac } from 'node:crypto';
import type { RawWebhookRequest } from 'corsair/core';
import type { MollieContext } from './index';
import { mollie } from './index';
import {
	MOLLIE_EVENTS,
	matchMollieWebhook,
	mollieSignatureValid,
	mollieWebhooks,
	parseMollieSecrets,
	withMollieSecret,
	withoutMollieSecret,
} from './webhooks';

// Next-gen webhooks (docs.mollie.com/reference/webhooks-new): JSON event, `X-Mollie-Signature:
// sha256=<hex HMAC-SHA256 of the unaltered body with the subscription's signing secret>`.

const SECRET = 'VpQ3WukU6uSCGQ8TPTD3WPDpac3GyNEj';

// Mollie's "Example event" (payment-link.paid with the full payment link embedded).
const EVENT = {
	resource: 'event',
	id: 'event_GvJ8WHrp5isUdRub9CJyH',
	type: 'payment-link.paid',
	entityId: 'pl_qng5gbbv8NAZ5gpM5ZYgx',
	createdAt: '2024-12-09T14:02:31.0Z',
	_embedded: {
		entity: {
			id: 'pl_qng5gbbv8NAZ5gpM5ZYgx',
			profileId: 'pfl_D96wnsu869',
			mode: 'live',
			description: 'Bicycle tires',
			amount: { currency: 'EUR', value: '24.95' },
			archived: false,
			redirectUrl: 'https://webshop.example.org/thanks',
			createdAt: '2021-03-20T09:29:56.0Z',
			expiresAt: '2023-06-06T11:00:00.0Z',
			reusable: true,
			_links: {
				self: {
					href: '/v2/payment-links/pl_qng5gbbv8NAZ5gpM5ZYgx',
					type: 'application/hal+json',
				},
				paymentLink: {
					href: 'https://payment-link.dev.mollielabs.com/payment/qng5gbbv8NAZ5gpM5ZYgx',
					type: 'application/hal+json',
				},
				documentation: {
					href: 'https://docs.mollie.com/reference/create-payment-link',
					type: 'text/html',
				},
			},
		},
	},
	_links: {
		self: {
			href: 'https://api.mollie.com/v2/events/event_GvJ8WHrp5isUdRub9CJyH',
			type: 'application/hal+json',
		},
		documentation: {
			href: 'https://docs.mollie.com/guides/webhooks',
			type: 'text/html',
		},
		'payment-link': {
			href: '/v2/payment-links/pl_qng5gbbv8NAZ5gpM5ZYgx',
			type: 'application/hal+json',
		},
	},
};

const sign = (body: string, secret = SECRET) =>
	`sha256=${createHmac('sha256', secret).update(body).digest('hex')}`;

function request(
	body: string,
	headers: Record<string, string> = { 'x-mollie-signature': sign(body) },
	extra: Partial<RawWebhookRequest> = {},
) {
	return {
		headers,
		body,
		rawBody: body,
		payload: JSON.parse(body) as unknown,
		...extra,
	} as RawWebhookRequest & { rawBody: string; payload: unknown };
}

const ctx = (key = SECRET) => ({ key }) as unknown as MollieContext;

describe('signature', () => {
	const body = JSON.stringify(EVENT);

	it('accepts the documented signature', async () => {
		const result = await mollieWebhooks.paymentLink.paid.handler(
			ctx(),
			request(body),
		);
		expect(result).toMatchObject({
			success: true,
			data: { id: 'event_GvJ8WHrp5isUdRub9CJyH' },
		});
	});

	it('refuses a forged signature, a missing header and a changed body', async () => {
		const forged = await mollieWebhooks.paymentLink.paid.handler(
			ctx(),
			request(body, { 'x-mollie-signature': sign(body, 'not-the-secret') }),
		);
		expect(forged).toMatchObject({ success: false, statusCode: 401 });
		const missing = await mollieWebhooks.paymentLink.paid.handler(
			ctx(),
			request(body, {}),
		);
		expect(missing).toMatchObject({ success: false, statusCode: 401 });
		const changed = body.replace('24.95', '2495.00');
		const tampered = await mollieWebhooks.paymentLink.paid.handler(
			ctx(),
			request(changed, { 'x-mollie-signature': sign(body) }),
		);
		expect(tampered).toMatchObject({ success: false, statusCode: 401 });
	});

	it('accepts one matching value when Mollie sends two headers (rotation example)', async () => {
		const result = await mollieWebhooks.paymentLink.paid.handler(
			ctx(),
			request(body, {
				'X-Mollie-Signature': `sha256=4a4c6f3ed4d15fee87ad44e07a7fa9b8, ${sign(body)}`,
			}),
		);
		expect(result).toMatchObject({ success: true });
	});

	it('checks against every stored subscription secret and uses a hand-stored one whole', () => {
		const stored = withMollieSecret(
			'dashboard secret, with a comma',
			'hook_1',
			SECRET,
		);
		expect(parseMollieSecrets(stored).sort()).toEqual(
			['dashboard secret, with a comma', SECRET].sort(),
		);
		expect(parseMollieSecrets('one secret with spaces')).toEqual([
			'one secret with spaces',
		]);
		expect(
			mollieSignatureValid(
				body,
				[sign(body, 'dashboard secret, with a comma')],
				parseMollieSecrets(stored),
			),
		).toBe(true);
		expect(withoutMollieSecret(stored, 'hook_1')).toBe(
			JSON.stringify({ dashboard: 'dashboard secret, with a comma' }),
		);
		expect(withoutMollieSecret(stored, 'hook_unknown')).toBeUndefined();
		expect(parseMollieSecrets('')).toEqual([]);
	});

	it('skips the check only when Hub verified the delivery', async () => {
		const result = await mollieWebhooks.paymentLink.paid.handler(
			ctx(''),
			request(body, {}, { hubVerified: true } as Partial<RawWebhookRequest>),
		);
		expect(result).toMatchObject({ success: true });
	});
});

describe('matching', () => {
	it('matches events from the body alone (Hub retries drop the headers)', () => {
		expect(
			matchMollieWebhook({
				headers: {},
				body: JSON.stringify(EVENT),
			} as RawWebhookRequest),
		).toBe(true);
		expect(
			mollieWebhooks.paymentLink.paid.match({
				headers: {},
				body: JSON.stringify(EVENT),
			} as RawWebhookRequest),
		).toBe(true);
		expect(
			mollieWebhooks.payment.paid.match({
				headers: {},
				body: JSON.stringify(EVENT),
			} as RawWebhookRequest),
		).toBe(false);
	});

	it('never matches a classic payment webhook (form-encoded id, unsigned)', () => {
		expect(
			matchMollieWebhook({
				headers: {},
				body: 'id=tr_d0b0E3EA3v',
			} as RawWebhookRequest),
		).toBe(false);
	});

	it('routes every documented type to its own webhook', () => {
		for (const [group, events] of Object.entries(MOLLIE_EVENTS)) {
			for (const [name, type] of Object.entries(events)) {
				const body = JSON.stringify({ ...EVENT, type });
				const tree = mollieWebhooks as unknown as Record<
					string,
					Record<string, { match: (r: RawWebhookRequest) => boolean }>
				>;
				expect([
					type,
					tree[group]?.[name]?.match({
						headers: {},
						body,
					} as RawWebhookRequest),
				]).toEqual([type, true]);
				expect(
					mollieWebhooks.other.event.match({
						headers: {},
						body,
					} as RawWebhookRequest),
				).toBe(false);
			}
		}
	});

	it('answers an unknown type through other.event with the envelope only', async () => {
		const body = JSON.stringify({
			...EVENT,
			type: 'terminal.paired',
			_embedded: { entity: { iban: 'NL55INGB0000000000' } },
		});
		const result = await mollieWebhooks.other.event.handler(
			ctx(),
			request(body),
		);
		expect(result).toEqual({
			success: true,
			data: {
				unhandled: 'terminal.paired',
				id: 'event_GvJ8WHrp5isUdRub9CJyH',
				entityId: 'pl_qng5gbbv8NAZ5gpM5ZYgx',
				createdAt: '2024-12-09T14:02:31.0Z',
			},
		});
	});
});

it('masks bank details in an event the same way as in answers (Y44)', async () => {
	const body = JSON.stringify({
		...EVENT,
		type: 'unmatched-credit-transfer.received',
		_embedded: {
			entity: {
				id: 'uct_1',
				source: { iban: 'NL55INGB0000000000', accountHolderName: 'John Doe' },
			},
		},
	});
	const result = await mollieWebhooks.unmatchedCreditTransfer.received.handler(
		ctx(),
		request(body),
	);
	expect(JSON.stringify(result)).not.toContain('NL55INGB0000000000');
	expect(JSON.stringify(result)).toContain('**************0000');
});

it('wires the webhooks into the plugin', () => {
	const plugin = mollie();
	expect(plugin.webhooks).toBe(mollieWebhooks);
	expect(
		plugin.pluginWebhookMatcher?.({
			headers: {},
			body: JSON.stringify(EVENT),
		} as RawWebhookRequest),
	).toBe(true);
});
