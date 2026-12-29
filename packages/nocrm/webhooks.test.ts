import type { NocrmContext } from './context';
import {
	matchNocrmWebhook,
	nocrmSignature,
	nocrmWebhooksNested,
	verifyNocrmSignature,
} from './webhooks';

const KEY = 'test-api-key';

// The body noCRM POSTed in the live run (12-05), trimmed, re-signed with KEY.
function delivery(overrides: Record<string, unknown> = {}) {
	const event = {
		id: 35250436,
		event: 'lead.creation',
		has_succeeded: null,
		try_count: 0,
		last_returned_code: null,
		event_params: {},
		extended_info: {},
		signature: nocrmSignature(35250436, KEY),
		data: {
			id: 40379408,
			title: 'corsair-plugin-test hook',
			status: 'Todo',
			step: 'Incoming',
			amount: null,
			currency: 'USD',
		},
		...overrides,
	};
	const body = { webhook_event: event };
	return {
		headers: { 'content-type': 'application/json' },
		body,
		payload: body,
		rawBody: JSON.stringify(body),
	};
}

const ctx = { key: KEY } as unknown as NocrmContext;

describe('noCRM webhooks', () => {
	it('signs with SHA-1 of the event id followed by the key', () => {
		// sha1("1k")
		expect(nocrmSignature(1, 'k')).toBe(
			'a17f72c5ccbec0f46add1bd50c47f97ea2078e2d',
		);
		expect(verifyNocrmSignature(delivery(), KEY)).toBe(true);
		expect(verifyNocrmSignature(delivery(), 'other-key')).toBe(false);
		expect(
			verifyNocrmSignature(
				delivery({ signature: nocrmSignature(40379408, KEY) }),
				KEY,
			),
		).toBe(false);
	});

	it('matches only documented noCRM events, wrapped or not', () => {
		expect(matchNocrmWebhook(delivery())).toBe(true);
		const flat = delivery();
		expect(
			matchNocrmWebhook({ headers: {}, body: flat.body.webhook_event }),
		).toBe(true);
		expect(matchNocrmWebhook(delivery({ event: 'something.else' }))).toBe(
			false,
		);
		expect(
			matchNocrmWebhook({ headers: {}, body: { event: 'lead.creation' } }),
		).toBe(false);
	});

	it('routes each event to its webhook', () => {
		expect(nocrmWebhooksNested.leads.created.match(delivery())).toBe(true);
		expect(nocrmWebhooksNested.leads.deleted.match(delivery())).toBe(false);
		expect(
			nocrmWebhooksNested.leads.statusChangedToWon.match(
				delivery({ event: 'lead.status.changed.to.won' }),
			),
		).toBe(true);
	});

	it('returns the unwrapped event when the signature is right', async () => {
		const result = await nocrmWebhooksNested.leads.created.handler(
			ctx,
			delivery() as never,
		);
		expect(result.success).toBe(true);
		expect(result.data?.event).toBe('lead.creation');
		expect((result.data?.data as { id: number }).id).toBe(40379408);
	});

	it('refuses a wrong signature with 401', async () => {
		const result = await nocrmWebhooksNested.leads.created.handler(
			ctx,
			delivery({ signature: '0'.repeat(40) }) as never,
		);
		expect(result).toMatchObject({ success: false, statusCode: 401 });
	});

	it('skips its own check when the Hub verified the delivery', async () => {
		const result = await nocrmWebhooksNested.leads.created.handler(ctx, {
			...delivery({ signature: '0'.repeat(40) }),
			hubVerified: true,
		} as never);
		expect(result.success).toBe(true);
	});
});
