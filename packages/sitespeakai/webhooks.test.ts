import type { RawWebhookRequest, WebhookRequest } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import crypto from 'crypto';
import { sitespeakai } from './index';
import {
	matchSiteSpeakAIPluginWebhook,
	verifySiteSpeakAIWebhookSignature,
} from './webhooks';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const SECRET = 'whsec-test-secret';
const plugin = sitespeakai({ key: 'k', webhookSecret: SECRET });
const ctx = { key: SECRET } as never;

const envelope = {
	id: '9194bb86-10ab-443c-829c-5c420c475e2f',
	timestamp: '2026-08-18T11:43:08+00:00',
	team_id: '8e7a1b4c-8c7c-4029-aa4e-c3bf3c8b7abc',
	external_reference: 'your-billing-id-123',
	chatbot_id: '8cc9fd44-4c7c-4d5d-aebe-68b03e8236fd',
};
const visitor = {
	id: 'a176e7eb-c8bb-4be0-bc1a-608f4377df8d',
	visitor_id: 'wh-visitor-1',
	email: 'customer@example.com',
	first_name: 'Jane',
	last_name: 'Doe',
	phone: null,
	custom_data: { company: 'Acme Co' },
};
const payloads = {
	'lead.captured': {
		...envelope,
		event: 'lead.captured',
		data: { visitor, chatbot_name: 'Support Agent' },
	},
	'escalation.created': {
		...envelope,
		event: 'escalation.created',
		data: {
			visitor,
			chatbot_name: 'Support Agent',
			last_message: 'Can I talk to a person?',
			inbox_url: 'https://sitespeak.ai/inbox/1',
		},
	},
	'client.credits_exhausted': {
		...envelope,
		chatbot_id: null,
		event: 'client.credits_exhausted',
		data: {
			message_limit: 1000,
			messages_used: 1000,
			topup_credits_remaining: 0,
		},
	},
	ping: { ...envelope, chatbot_id: null, event: 'ping', data: {} },
};

function sign(body: string, secret = SECRET) {
	return `sha256=${crypto.createHmac('sha256', secret).update(body).digest('hex')}`;
}

function request(
	event: keyof typeof payloads,
	overrides: { signature?: string; body?: string } = {},
) {
	const rawBody = overrides.body ?? JSON.stringify(payloads[event]);
	return {
		payload: JSON.parse(rawBody) as unknown,
		body: rawBody,
		rawBody,
		headers: {
			'content-type': 'application/json',
			'x-signature-256': overrides.signature ?? sign(rawBody),
			'x-webhook-event': event,
			'x-delivery-id': envelope.id,
		},
	};
}

type TestRequest = RawWebhookRequest & WebhookRequest<unknown>;
type TestHook = {
	match: (request: RawWebhookRequest) => boolean;
	handler: (
		ctx: never,
		request: TestRequest,
	) => Promise<{
		success: boolean;
		statusCode?: number;
		data?: { [key: string]: unknown; data: Record<string, unknown> };
	}>;
};
const hooks = plugin.webhooks as unknown as {
	leads: { captured: TestHook };
	escalations: { created: TestHook };
	clients: { creditsExhausted: TestHook };
	ping: { received: TestHook };
};
const handlers: Record<keyof typeof payloads, TestHook> = {
	'lead.captured': hooks.leads.captured,
	'escalation.created': hooks.escalations.created,
	'client.credits_exhausted': hooks.clients.creditsExhausted,
	ping: hooks.ping.received,
};

describe('SiteSpeakAI webhooks', () => {
	it.each(Object.keys(handlers) as (keyof typeof handlers)[])(
		'%s: matches only its own event and accepts a valid signature',
		async (event) => {
			const req = request(event);
			for (const [other, webhook] of Object.entries(handlers)) {
				expect(webhook.match(req)).toBe(other === event);
			}
			const result = await handlers[event].handler(ctx, req);
			expect(result.success).toBe(true);
			expect(result.data).toMatchObject({ id: envelope.id, event });
		},
	);

	it('keeps event-specific data', async () => {
		const result = await handlers['escalation.created'].handler(
			ctx,
			request('escalation.created'),
		);
		expect(result.data?.data.last_message).toBe('Can I talk to a person?');
		const credits = await handlers['client.credits_exhausted'].handler(
			ctx,
			request('client.credits_exhausted'),
		);
		expect(credits.data?.chatbot_id).toBeNull();
		expect(credits.data?.data.topup_credits_remaining).toBe(0);
	});

	it('logs only ids: no external_reference or visitor details', async () => {
		const logged = logEventFromContext as jest.Mock;
		logged.mockClear();
		for (const event of Object.keys(handlers) as (keyof typeof handlers)[]) {
			const result = await handlers[event].handler(ctx, request(event));
			expect(result.success).toBe(true);
		}
		expect(logged).toHaveBeenCalledTimes(4);
		for (const [, , payload] of logged.mock.calls) {
			const text = JSON.stringify(payload);
			expect(payload).not.toHaveProperty('external_reference');
			expect(text).not.toContain('your-billing-id-123');
			expect(text).not.toContain('customer@example.com');
			expect(payload).toHaveProperty('delivery_id', envelope.id);
		}
	});

	it('rejects a wrong, truncated or missing signature with 401', async () => {
		const body = JSON.stringify(payloads['lead.captured']);
		for (const signature of [sign(body, 'other-secret'), 'sha256=abc', '']) {
			const base = request('lead.captured', { signature });
			const { 'x-signature-256': _sig, ...unsigned } = base.headers;
			const req = signature ? base : { ...base, headers: unsigned };
			const result = await handlers['lead.captured'].handler(ctx, req);
			expect(result).toMatchObject({ success: false, statusCode: 401 });
		}
	});

	it('rejects a body changed after signing', async () => {
		const body = JSON.stringify(payloads['lead.captured']);
		const req = request('lead.captured', { signature: sign(body) });
		req.rawBody = body.replace('Jane', 'John');
		const result = await handlers['lead.captured'].handler(ctx, req);
		expect(result).toMatchObject({ success: false, statusCode: 401 });
	});

	it('fails closed without a secret and skips the check when the Hub verified it', () => {
		const req = request('ping');
		expect(verifySiteSpeakAIWebhookSignature(req, undefined)).toEqual({
			valid: false,
			error: 'Missing webhook secret',
		});
		expect(
			verifySiteSpeakAIWebhookSignature(
				{ ...req, headers: {}, hubVerified: true },
				undefined,
			),
		).toEqual({ valid: true });
	});

	it('answers 400 to a signed payload that is not the event shape', async () => {
		const body = JSON.stringify({ event: 'lead.captured', data: {} });
		const result = await handlers['lead.captured'].handler(
			ctx,
			request('lead.captured', { body }),
		);
		expect(result).toMatchObject({ success: false, statusCode: 400 });
	});

	it('plugin matcher needs a SiteSpeak header and a handled event', () => {
		const req = request('lead.captured');
		expect(matchSiteSpeakAIPluginWebhook(req)).toBe(true);
		expect(
			matchSiteSpeakAIPluginWebhook({
				headers: {},
				body: payloads['lead.captured'],
			}),
		).toBe(false);
		expect(
			matchSiteSpeakAIPluginWebhook({
				headers: { 'X-Webhook-Event': 'something.else' },
				body: { ...envelope, event: 'something.else' },
			}),
		).toBe(false);
	});

	it('declares a schema for every webhook', () => {
		expect(Object.keys(plugin.webhookSchemas ?? {}).sort()).toEqual([
			'clients.creditsExhausted',
			'escalations.created',
			'leads.captured',
			'ping.received',
		]);
	});
});
