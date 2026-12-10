import { createHmac } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import type { PolarContext, PolarWebhookPayload } from '../index';
import { polar } from '../index';
import examples from './examples.json';
import {
	matchPolarTenantWebhook,
	matchPolarWebhook,
	POLAR_WEBHOOK_EVENTS,
	polarWebhookSchemas,
	polarWebhooks,
	protectPolarWebhookHooks,
	verifyPolarSignature,
} from './index';

// examples.json: one body per event, built from the 2026-10 payload schemas (coverage of every
// event; it proves the handlers take each type, not the schemas). Every organization id in them
// is this one. The hand-written customer.created test below doesn't use it.
const ORG = '3f1c2a8e-5b7d-4e9a-a1c6-0d2e4f6a8b10';
const SECRET = 'whsec_MfKQ9r8GKYqrTwjUPD8ILPZIo2LaLaSw';
const now = Math.floor(Date.now() / 1000);
const id = 'msg_2nV8Jq4wLt7Xc1Rb9Hd3Kf6Ye0';
// `unknown` because the JSON import's inferred type is narrower than a delivery body.
const bodies = examples as unknown as Record<string, PolarWebhookPayload>;

function bodyOf(type: string): PolarWebhookPayload {
	const body = bodies[type];
	if (!body) throw new Error(`no example for ${type}`);
	return body;
}

/** Standard Webhooks: the key is the base64 after `whsec_`. */
function signed(rawBody: string, timestamp = now, key?: Buffer) {
	const signature = createHmac(
		'sha256',
		key ?? Buffer.from(SECRET.slice(6), 'base64'),
	)
		.update(`${id}.${timestamp}.${rawBody}`)
		.digest('base64');
	return {
		'webhook-id': id,
		'webhook-timestamp': String(timestamp),
		'webhook-signature': `v1,${signature}`,
		'webhook-api-version': '2026-10',
	};
}

const ctx = { key: SECRET } as PolarContext;

type Handler = (typeof polarWebhooks)['order']['paid'];
function handlerFor(path: string): Handler {
	const [group, action] = path.split('.') as [string, string];
	return (polarWebhooks as unknown as Record<string, Record<string, Handler>>)[
		group
	]?.[action] as Handler;
}

describe('Polar webhook signatures', () => {
	it('passes the Standard Webhooks test vector', () => {
		const request = {
			headers: {
				'webhook-id': 'msg_p5jXN8AQM9LWM0D4loKWxJek',
				'webhook-timestamp': '1614265330',
				'webhook-signature': 'v1,g0hM9SsE+OTPJTGt/tmIKtSyZlE3uFJELVlNIOLJ1OE=',
			},
			payload: { test: 2432232314 },
			rawBody: '{"test": 2432232314}',
		};
		expect(verifyPolarSignature(request, SECRET, 1614265330_000)).toBe(true);
		expect(
			verifyPolarSignature(
				{ ...request, rawBody: '{"test": 2432232315}' },
				SECRET,
				1614265330_000,
			),
		).toBe(false);
		// Five minutes and one second later.
		expect(verifyPolarSignature(request, SECRET, 1614265631_000)).toBe(false);
	});

	it("accepts Polar's original scheme for secrets made before 8 September 2026", () => {
		const rawBody = JSON.stringify(bodyOf('order.paid'));
		const headers = signed(rawBody, now, Buffer.from(SECRET, 'utf8'));
		expect(
			verifyPolarSignature({ headers, payload: {}, rawBody }, SECRET),
		).toBe(true);
	});

	it('accepts any of several stored secrets while one is rotated', () => {
		const rawBody = JSON.stringify(bodyOf('order.paid'));
		const headers = signed(rawBody);
		expect(
			verifyPolarSignature(
				{ headers, payload: {}, rawBody },
				`whsec_dGhlLW9sZC1zZWNyZXQtZm9yLXJvdGF0aW9u, ${SECRET}`,
			),
		).toBe(true);
		expect(
			verifyPolarSignature(
				{ headers, payload: {}, rawBody },
				'whsec_dGhlLW9sZC1zZWNyZXQtZm9yLXJvdGF0aW9u',
			),
		).toBe(false);
		expect(
			verifyPolarSignature(
				{ headers, payload: {}, rawBody },
				`whsec_dGhlLW9sZC1zZWNyZXQtZm9yLXJvdGF0aW9u\n${SECRET}`,
			),
		).toBe(true);
	});

	it('compares a stored secret whole, never split on spaces (Y90)', () => {
		const rawBody = JSON.stringify(bodyOf('order.paid'));
		const headers = signed(rawBody);
		// Each word of a value with a space was once a secret of its own.
		expect(
			verifyPolarSignature(
				{ headers, payload: {}, rawBody },
				`whsec_dGhlLW9sZC1zZWNyZXQtZm9yLXJvdGF0aW9u ${SECRET}`,
			),
		).toBe(false);
	});

	it('refuses a delivery without its headers or with a malformed signature', () => {
		const rawBody = JSON.stringify(bodyOf('order.paid'));
		const { 'webhook-signature': _, ...unsigned } = signed(rawBody);
		expect(
			verifyPolarSignature({ headers: unsigned, payload: {}, rawBody }, SECRET),
		).toBe(false);
		expect(
			verifyPolarSignature(
				{
					headers: { ...unsigned, 'webhook-signature': 'v1,not-base64' },
					payload: {},
					rawBody,
				},
				SECRET,
			),
		).toBe(false);
	});
});

describe('Polar webhook events', () => {
	it('covers every event in the 2026-10 spec', () => {
		expect(Object.values(POLAR_WEBHOOK_EVENTS).sort()).toEqual(
			Object.keys(bodies).sort(),
		);
	});

	it.each(Object.entries(POLAR_WEBHOOK_EVENTS))(
		'checks, routes and parses %s',
		async (path, type) => {
			const payload = bodyOf(type);
			const rawBody = JSON.stringify(payload, null, 1);
			const headers = signed(rawBody);
			const handler = handlerFor(path);
			expect(matchPolarWebhook({ headers, body: rawBody })).toBe(true);
			expect(handler.match({ headers, body: payload })).toBe(true);
			expect(
				polarWebhookSchemas[path]?.payload.safeParse(payload).success,
			).toBe(true);
			const member =
				type.startsWith('member.') || type.startsWith('customer_seat.');
			expect(matchPolarTenantWebhook({ headers, body: payload })).toEqual(
				member ? null : { linkType: 'organization_id', externalId: ORG },
			);
			await expect(
				handler.handler(ctx, { headers, payload, rawBody }),
			).resolves.toEqual({ success: true, data: payload });
			await expect(
				handler.handler(ctx, { headers, payload, rawBody: `${rawBody} ` }),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
			await expect(
				handler.handler(ctx, {
					headers: signed(rawBody, now - 301),
					payload,
					rawBody,
				}),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
		},
	);

	it('parses a hand-written customer.created delivery and routes it by its organization', async () => {
		// Written from the customer.created reference page (Customer fields), not from examples.json.
		const payload = {
			type: 'customer.created',
			timestamp: '2026-11-20T15:04:05.000000Z',
			api_version: '2026-10',
			data: {
				id: '992fae2a-2a17-4b7a-8d9e-e287cf90131b',
				created_at: '2026-11-20T15:04:05.000000Z',
				modified_at: null,
				metadata: { plan_source: 'signup-form' },
				external_id: 'usr_8f14e45f',
				email: 'dana.reyes@lumenlabs.dev',
				email_verified: false,
				type: 'individual',
				name: 'Dana Reyes',
				billing_name: null,
				billing_address: null,
				tax_id: null,
				organization_id: ORG,
				deleted_at: null,
			},
		};
		const rawBody = JSON.stringify(payload);
		const headers = signed(rawBody);
		// `unknown` because the hand-written body is checked by the handler, not by TypeScript.
		const delivery = payload as unknown as PolarWebhookPayload;
		expect(matchPolarWebhook({ headers, body: rawBody })).toBe(true);
		expect(matchPolarTenantWebhook({ headers, body: delivery })).toEqual({
			linkType: 'organization_id',
			externalId: ORG,
		});
		await expect(
			handlerFor('customer.created').handler(ctx, {
				headers,
				payload: delivery,
				rawBody,
			}),
		).resolves.toMatchObject({
			success: true,
			data: {
				type: 'customer.created',
				data: { email: 'dana.reyes@lumenlabs.dev', organization_id: ORG },
			},
		});
	});

	it('routes each event by the body alone, and leaves other bodies alone', () => {
		const payload = bodyOf('subscription.past_due');
		expect(
			handlerFor('subscription.pastDue').match({ headers: {}, body: payload }),
		).toBe(true);
		expect(
			handlerFor('subscription.paused').match({ headers: {}, body: payload }),
		).toBe(false);
		// A Standard Webhooks delivery from another provider.
		const other = { type: 'email.sent', data: { id: 'x' } };
		expect(
			matchPolarWebhook({
				headers: signed(JSON.stringify(other)),
				body: other,
			}),
		).toBe(false);
		// A Polar body that came without the Standard Webhooks id header.
		expect(matchPolarWebhook({ headers: {}, body: payload })).toBe(false);
	});

	it('refuses a signed body whose data does not match its event', async () => {
		const payload = {
			...bodyOf('order.paid'),
			data: [] as unknown as PolarWebhookPayload['data'],
		};
		const rawBody = JSON.stringify(payload);
		await expect(
			handlerFor('order.paid').handler(ctx, {
				headers: signed(rawBody),
				payload,
				rawBody,
			}),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
	});

	it("drops a checkout's client_secret from the delivered data; its url (which embeds it) stays", async () => {
		const payload = {
			...bodyOf('checkout.created'),
			data: {
				...bodyOf('checkout.created').data,
				client_secret: 'polar_c_4kT9wXq2LmNv8RbZ1sYd6HfJ',
				url: 'https://buy.polar.sh/polar_c_4kT9wXq2LmNv8RbZ1sYd6HfJ',
			},
		};
		const rawBody = JSON.stringify(payload);
		const result = await handlerFor('checkout.created').handler(ctx, {
			headers: signed(rawBody),
			payload,
			rawBody,
		});
		expect(result).toMatchObject({ success: true });
		const data = JSON.stringify((result as { data?: unknown }).data);
		expect(data).not.toContain('client_secret');
		expect(data).toContain(
			'https://buy.polar.sh/polar_c_4kT9wXq2LmNv8RbZ1sYd6HfJ',
		);
	});
});

describe('hooks and Hub', () => {
	it('does not call a before hook on an altered delivery', async () => {
		const before = jest.fn((hookCtx, request) => ({
			ctx: hookCtx,
			args: request,
		}));
		const hook = protectPolarWebhookHooks({ order: { paid: { before } } })
			?.order?.paid;
		const payload = bodyOf('order.paid');
		const rawBody = JSON.stringify(payload);
		const headers = signed(rawBody);
		await hook?.before?.(ctx, { headers, payload, rawBody: `${rawBody} ` });
		expect(before).not.toHaveBeenCalled();
		await hook?.before?.(ctx, { headers, payload, rawBody });
		expect(before).toHaveBeenCalledTimes(1);
	});

	it('skips the signature check for a delivery Hub already verified', async () => {
		const payload = bodyOf('order.paid');
		const { webhooks } = createCorsair({ plugins: [polar()] }).polar;
		const delivery = await webhooks.order.paid.handler({
			headers: {},
			payload,
			hubVerified: true,
		});
		expect(delivery).toMatchObject({ success: true, data: payload });
	});
});
